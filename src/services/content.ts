/**
 * 3ADM — Content Service
 * Promotions, Banners, Highlights, Services Tech, Quotations
 */
import { supabase } from "@/lib/supabase";

// ─── PROMOTIONS ────────────────────────────────────────────────

export async function getPromotions(activeOnly = true) {
  let q = supabase
    .from("promotions")
    .select("*")
    .order("sort_order");

  if (activeOnly) q = q.eq("is_active", true).or("valid_until.is.null,valid_until.gte." + new Date().toISOString());

  const { data, error } = await q;
  if (error) throw error;
  return data ?? [];
}

export async function adminUpsertPromotion(promo: Record<string, unknown>) {
  const { id, ...rest } = promo as any;
  if (id) {
    const { data, error } = await supabase.from("promotions").update({ ...rest, updated_at: new Date().toISOString() }).eq("id", id).select().single();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from("promotions").insert(rest).select().single();
  if (error) throw error;
  return data;
}

export async function adminDeletePromotion(id: string) {
  const { error } = await supabase.from("promotions").delete().eq("id", id);
  if (error) throw error;
}

// ─── BANNERS ──────────────────────────────────────────────────

export async function getBanners(position = "homepage") {
  const { data, error } = await supabase
    .from("banners")
    .select("*")
    .eq("is_active", true)
    .eq("position", position)
    .order("sort_order");
  if (error) throw error;
  return data ?? [];
}

export async function adminUpsertBanner(banner: Record<string, unknown>) {
  const { id, ...rest } = banner as any;
  if (id) {
    const { data, error } = await supabase.from("banners").update({ ...rest, updated_at: new Date().toISOString() }).eq("id", id).select().single();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from("banners").insert(rest).select().single();
  if (error) throw error;
  return data;
}

export async function adminDeleteBanner(id: string) {
  const { error } = await supabase.from("banners").delete().eq("id", id);
  if (error) throw error;
}

// ─── HIGHLIGHTS ───────────────────────────────────────────────

export async function getHighlights(limit = 6, publishedOnly = true) {
  let q = supabase
    .from("highlights")
    .select("*")
    .order("sort_order")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (publishedOnly) q = q.eq("is_published", true);

  const { data, error } = await q;
  if (error) throw error;
  return data ?? [];
}

export async function adminGetHighlights() {
  const { data, error } = await supabase
    .from("highlights")
    .select("*")
    .order("sort_order")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function adminUpsertHighlight(item: Record<string, unknown>) {
  const { id, ...rest } = item as any;
  if (id) {
    const { data, error } = await supabase.from("highlights").update({ ...rest, updated_at: new Date().toISOString() }).eq("id", id).select().single();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from("highlights").insert(rest).select().single();
  if (error) throw error;
  return data;
}

export async function adminDeleteHighlight(id: string) {
  const { error } = await supabase.from("highlights").delete().eq("id", id);
  if (error) throw error;
}

// ─── SERVICES TECH ────────────────────────────────────────────

export async function getServicesTech(featuredOnly = false) {
  let q = supabase.from("services_tech").select("*").eq("is_active", true).order("sort_order");
  if (featuredOnly) q = q.eq("is_featured", true);
  const { data, error } = await q;
  if (error) throw error;
  return data ?? [];
}

export async function adminUpsertService(svc: Record<string, unknown>) {
  const { id, ...rest } = svc as any;
  if (id) {
    const { data, error } = await supabase.from("services_tech").update({ ...rest, updated_at: new Date().toISOString() }).eq("id", id).select().single();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from("services_tech").insert(rest).select().single();
  if (error) throw error;
  return data;
}

export async function adminDeleteService(id: string) {
  const { error } = await supabase.from("services_tech").delete().eq("id", id);
  if (error) throw error;
}

// ─── QUOTATIONS ───────────────────────────────────────────────

export async function createQuotation(data: {
  full_name: string;
  email: string;
  phone: string;
  company?: string;
  subject: string;
  description: string;
  service_type?: string;
  budget_range?: string;
  user_id?: string;
  file_urls?: string[];
}) {
  const { data: result, error } = await supabase
    .from("quotations")
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return result;
}

export async function uploadQuotationFile(file: File, ref: string): Promise<string> {
  const ext = file.name.split(".").pop();
  const path = `quotations/${ref}-${Date.now()}.${ext}`;
  const { error } = await supabase.storage.from("banners").upload(path, file, { upsert: true });
  if (error) throw error;
  const { data } = supabase.storage.from("banners").getPublicUrl(path);
  return data.publicUrl;
}

export async function adminGetQuotations() {
  const { data, error } = await supabase
    .from("quotations")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function adminUpdateQuotationStatus(id: string, status: string, notes?: string) {
  const { error } = await supabase
    .from("quotations")
    .update({ status, admin_notes: notes, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw error;
}

// ─── PAYMENT PROOFS ───────────────────────────────────────────

export async function uploadPaymentProof(
  file: File,
  orderId: string,
  userId?: string,
): Promise<string> {
  const ext = file.name.split(".").pop();
  const path = `${userId ?? "guest"}/${orderId}-${Date.now()}.${ext}`;
  const { error } = await supabase.storage
    .from("payment-proofs")
    .upload(path, file, { upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from("payment-proofs").getPublicUrl(path);
  return data.publicUrl;
}

export async function savePaymentProof(
  orderId: string,
  fileUrl: string,
  fileName: string,
  fileType: string,
  userId?: string,
) {
  const { data, error } = await supabase
    .from("payment_proofs")
    .insert({ order_id: orderId, file_url: fileUrl, file_name: fileName, file_type: fileType, user_id: userId ?? null })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getPaymentProofs(orderId: string) {
  const { data, error } = await supabase
    .from("payment_proofs")
    .select("*")
    .eq("order_id", orderId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function adminGetAllPaymentProofs() {
  const { data, error } = await supabase
    .from("payment_proofs")
    .select(`*, orders(order_number, total, status), user_profiles(full_name, phone)`)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function adminReviewPaymentProof(
  id: string,
  status: "approved" | "rejected",
  adminNote: string,
  adminId: string,
) {
  const { error } = await supabase
    .from("payment_proofs")
    .update({ status, admin_note: adminNote, reviewed_by: adminId, reviewed_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw error;

  // Se aprovado, actualizar payment status da order
  if (status === "approved") {
    const { data: proof } = await supabase.from("payment_proofs").select("order_id").eq("id", id).single();
    if (proof) {
      await supabase.from("payments").update({ status: "aprovado", paid_at: new Date().toISOString() }).eq("order_id", proof.order_id);
      await supabase.from("orders").update({ status: "confirmado" }).eq("id", proof.order_id);
    }
  }
}

// ─── BLOG ADMIN ───────────────────────────────────────────────

export async function adminGetBlogPosts() {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function adminGetBlogPost(id: string) {
  const { data, error } = await supabase.from("blog_posts").select("*").eq("id", id).single();
  if (error) throw error;
  return data;
}

export async function adminUpsertBlogPost(post: Record<string, unknown>) {
  const { id, ...rest } = post as any;
  if (id) {
    const { data, error } = await supabase.from("blog_posts").update({ ...rest, updated_at: new Date().toISOString() }).eq("id", id).select().single();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from("blog_posts").insert(rest).select().single();
  if (error) throw error;
  return data;
}

export async function adminDeleteBlogPost(id: string) {
  const { error } = await supabase.from("blog_posts").delete().eq("id", id);
  if (error) throw error;
}

// ─── UPLOAD helper (admin images) ─────────────────────────────

export async function uploadAdminImage(file: File, folder: string): Promise<string> {
  const ext = file.name.split(".").pop();
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage.from("banners").upload(path, file, { upsert: true });
  if (error) throw error;
  const { data } = supabase.storage.from("banners").getPublicUrl(path);
  return data.publicUrl;
}
