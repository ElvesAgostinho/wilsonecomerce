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

// ─── VIDEO UPLOAD (Supabase Storage) ──────────────────────────
export async function uploadProductVideo(
  file: File,
  productSku: string,
): Promise<string> {
  const ext = file.name.split(".").pop();
  const path = `videos/${productSku}-${Date.now()}.${ext}`;

  const { error } = await supabase.storage
    .from("media")
    .upload(path, file, { upsert: true });

  if (error) throw error;

  const { data } = supabase.storage.from("media").getPublicUrl(path);
  return data.publicUrl;
}

// ─── PRODUCT VARIATIONS ───────────────────────────────────────
export async function getProductVariations(productId: string) {
  const { data, error } = await supabase
    .from("product_variations")
    .select("*")
    .eq("product_id", productId)
    .order("sort_order");
  if (error) throw error;
  return data ?? [];
}

export async function upsertVariation(variation: Record<string, unknown>) {
  if (variation.id) {
    const { error } = await supabase
      .from("product_variations")
      .update(variation)
      .eq("id", variation.id);
    if (error) throw error;
  } else {
    const { error } = await supabase
      .from("product_variations")
      .insert(variation);
    if (error) throw error;
  }
}

export async function deleteVariation(id: string) {
  const { error } = await supabase
    .from("product_variations")
    .delete()
    .eq("id", id);
  if (error) throw error;
}

// ─── PRODUCT KITS ─────────────────────────────────────────────
export async function getProductKitComponents(productId: string) {
  const { data, error } = await supabase
    .from("product_kits")
    .select("*, products!component_product_id(id, name, sku, main_image, price, stock)")
    .eq("kit_product_id", productId);
  if (error) throw error;
  return data ?? [];
}

export async function upsertKitComponent(kit: Record<string, unknown>) {
  if (kit.id) {
    const { error } = await supabase
      .from("product_kits")
      .update({ quantity: kit.quantity })
      .eq("id", kit.id);
    if (error) throw error;
  } else {
    const { error } = await supabase.from("product_kits").insert(kit);
    if (error) throw error;
  }
}

export async function deleteKitComponent(id: string) {
  const { error } = await supabase.from("product_kits").delete().eq("id", id);
  if (error) throw error;
}

// ─── PRODUCT TRANSIT ──────────────────────────────────────────
export async function getTransitProducts() {
  const { data, error } = await supabase
    .from("product_transit")
    .select("*, products(id, name, sku, main_image, stock)")
    .neq("status", "Recebido")
    .order("expected_at", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function confirmTransitReceival(
  transitId: string,
  productId: string,
  qty: number,
  adminId?: string,
) {
  // Update transit record
  const { error: tErr } = await supabase
    .from("product_transit")
    .update({ status: "Recebido", received_at: new Date().toISOString() })
    .eq("id", transitId);
  if (tErr) throw tErr;

  // Get current stock
  const { data: product } = await supabase
    .from("products")
    .select("stock, stock_in_transit")
    .eq("id", productId)
    .single();

  if (!product) throw new Error("Produto não encontrado");

  const newStock = (product.stock ?? 0) + qty;
  const newTransit = Math.max(0, (product.stock_in_transit ?? 0) - qty);

  await supabase
    .from("products")
    .update({ stock: newStock, stock_in_transit: newTransit })
    .eq("id", productId);

  await supabase.from("stock_movements").insert({
    product_id: productId,
    type: "entrada",
    qty,
    qty_before: product.stock,
    qty_after: newStock,
    note: `Receção de trânsito (transit_id: ${transitId})`,
    user_id: adminId,
  });
}

// ─── STOCK DASHBOARD ──────────────────────────────────────────
export async function getStockDashboard() {
  const { data, error } = await supabase
    .from("products")
    .select(
      `id, name, sku, price, cost_price, stock, stock_available, stock_reserved,
       stock_in_transit, min_stock, is_active, last_sold_at, categories(name), brands(name)`,
    )
    .order("stock", { ascending: true });
  if (error) throw error;

  const products = data ?? [];
  const active = products.filter((p) => p.is_active);
  const outOfStock = active.filter((p) => (p.stock ?? 0) === 0);
  const lowStock = active.filter(
    (p) => (p.stock ?? 0) > 0 && (p.stock ?? 0) <= (p.min_stock ?? 5),
  );
  const inTransit = products.filter((p) => (p.stock_in_transit ?? 0) > 0);
  const totalInventoryValue = active.reduce(
    (acc, p) => acc + (p.cost_price ?? p.price ?? 0) * (p.stock ?? 0),
    0,
  );

  return {
    products,
    kpis: {
      total: products.length,
      active: active.length,
      outOfStock: outOfStock.length,
      lowStock: lowStock.length,
      inTransit: inTransit.length,
      totalInventoryValue,
    },
  };
}
