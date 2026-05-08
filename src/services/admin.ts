/**
 * Wilson Ecommerce — Admin Service
 * Painel do Dono: KPIs, product management, orders, stock, reports
 */
import { supabase } from "@/lib/supabase";

// ─── DASHBOARD KPIs ───────────────────────────────────────────
export async function getDashboardKPIs() {
  const { data, error } = await supabase.rpc("get_dashboard_kpis");
  if (error) throw error;
  return data as {
    total_revenue: number;
    orders_today: number;
    orders_pending: number;
    orders_total: number;
    products_count: number;
    low_stock: number;
    customers_count: number;
    revenue_month: number;
  };
}

// ─── MONTHLY SALES ────────────────────────────────────────────
export async function getMonthlySales(months = 6) {
  const { data, error } = await supabase.rpc("get_monthly_sales", {
    months_back: months,
  });
  if (error) throw error;
  return (data ?? []) as Array<{
    month: string;
    revenue: number;
    orders: number;
  }>;
}

// ─── TOP PRODUCTS ─────────────────────────────────────────────
export async function getTopProducts(limit = 10) {
  const { data, error } = await supabase.rpc("get_top_products", {
    p_limit: limit,
  });
  if (error) throw error;
  return data ?? [];
}

// ─── ALL ORDERS (admin) ───────────────────────────────────────
export async function getAllOrders(opts?: {
  status?: string;
  search?: string;
  limit?: number;
  offset?: number;
}) {
  let query = supabase
    .from("orders")
    .select(
      `id, order_number, status, total, created_at, guest_email, guest_phone,
       user_profiles(full_name, phone),
       payments(method, status),
       payment_proofs(id, file_url, status)`
    )
    .order("created_at", { ascending: false });

  if (opts?.status && opts.status !== "todos")
    query = query.eq("status", opts.status);
  if (opts?.search)
    query = query.or(
      `order_number.ilike.%${opts.search}%,guest_email.ilike.%${opts.search}%`,
    );
  if (opts?.limit) query = query.limit(opts.limit);

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

// ─── UPDATE ORDER STATUS (admin) ──────────────────────────────
export async function updateOrderStatus(
  orderId: string,
  status: string,
  note?: string,
  adminId?: string,
) {
  const { error } = await supabase
    .from("orders")
    .update({ status })
    .eq("id", orderId);
  if (error) throw error;

  await supabase.from("order_status_history").insert({
    order_id: orderId,
    status,
    note: note ?? `Status atualizado para: ${status}`,
    user_id: adminId,
  });
}

// ─── PRODUCT CRUD (admin) ─────────────────────────────────────
export async function adminCreateProduct(product: Record<string, unknown>) {
  const { data, error } = await supabase
    .from("products")
    .insert(product)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function adminUpdateProduct(
  id: string,
  updates: Record<string, unknown>,
) {
  const { data, error } = await supabase
    .from("products")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function adminDeleteProduct(id: string) {
  const { error } = await supabase
    .from("products")
    .update({ is_active: false })
    .eq("id", id);
  if (error) throw error;
}

// ─── STOCK ADJUSTMENT (admin) ─────────────────────────────────
export async function adjustStock(
  productId: string,
  qty: number,
  type: "entrada" | "ajuste",
  note: string,
  adminId?: string,
) {
  const { data: product } = await supabase
    .from("products")
    .select("stock")
    .eq("id", productId)
    .single();

  if (!product) throw new Error("Produto não encontrado");

  const newQty = type === "entrada" ? product.stock + qty : qty;

  await supabase
    .from("products")
    .update({ stock: newQty })
    .eq("id", productId);

  await supabase.from("stock_movements").insert({
    product_id: productId,
    type,
    qty,
    qty_before: product.stock,
    qty_after: newQty,
    note,
    user_id: adminId,
  });
}

// ─── LOW STOCK ALERTS (admin) ─────────────────────────────────
export async function getLowStockProducts() {
  const { data, error } = await supabase
    .from("products")
    .select("id, sku, name, stock, min_stock, brands(name)")
    .eq("is_active", true)
    .filter("stock", "lte", supabase.from("products").select("min_stock"))
    .order("stock");
  if (error) throw error;
  return data ?? [];
}

// ─── ALL CUSTOMERS (admin) ────────────────────────────────────
export async function getAllCustomers(limit = 50) {
  const { data, error } = await supabase
    .from("user_profiles")
    .select("id, full_name, phone, role, province, created_at, b2b_company")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}

// ─── IMAGE UPLOAD (Supabase Storage) ──────────────────────────
export async function uploadProductImage(
  file: File,
  productSku: string,
): Promise<string> {
  const ext = file.name.split(".").pop();
  const path = `products/${productSku}-${Date.now()}.${ext}`;

  const { error } = await supabase.storage
    .from("product-images")
    .upload(path, file, { upsert: true });

  if (error) throw error;

  const { data } = supabase.storage
    .from("product-images")
    .getPublicUrl(path);

  return data.publicUrl;
}
