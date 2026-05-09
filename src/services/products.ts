/**
 * Wilson Ecommerce — Products Service
 * Replaces the static catalog.ts with live Supabase queries
 */
import { supabase } from "@/lib/supabase";
import type { Product, Category, Brand } from "@/lib/supabase";

// ─── PRODUCTS ────────────────────────────────────────────────

export async function getProducts(opts?: {
  category?: string;
  brand?: string;
  search?: string;
  flash?: boolean;
  featured?: boolean;
  minPrice?: number;
  maxPrice?: number;
  limit?: number;
  offset?: number;
}): Promise<Product[]> {
  let query = supabase
    .from("products")
    .select(
      `*, brands(id,slug,name,logo_url), categories(id,slug,name,icon)`,
    )
    .eq("is_active", true)
    .order("is_featured", { ascending: false })
    .order("sales_count", { ascending: false });

  // NOTE: Filtering on joined-table columns (brands.slug, categories.slug) does NOT work
  // in PostgREST via the JS client without using explicit subquery syntax.
  // Client-side filtering (useMemo in produtos.tsx) handles category/brand filtering correctly.
  if (opts?.flash) query = query.eq("is_flash", true);
  if (opts?.featured) query = query.eq("is_featured", true);
  if (opts?.minPrice) query = query.gte("price", opts.minPrice);
  if (opts?.maxPrice) query = query.lte("price", opts.maxPrice);
  if (opts?.search)
    query = query.ilike("name", `%${opts.search}%`);
  if (opts?.limit) query = query.limit(opts.limit);
  if (opts?.offset) query = query.range(opts.offset, (opts.offset + (opts.limit ?? 20)) - 1);

  const { data, error } = await query;
  if (error) {
    console.error("[getProducts] Supabase error:", error.message);
    throw error;
  }
  return (data ?? []) as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select(`*, brands(id,slug,name,logo_url), categories(id,slug,name,icon)`)
    .eq("slug", slug)
    .eq("is_active", true)
    .single();
  if (error) return null;
  return data as Product;
}

export async function getProductById(id: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select(`*, brands(id,slug,name,logo_url), categories(id,slug,name,icon)`)
    .eq("id", id)
    .eq("is_active", true)
    .single();
  if (error) return null;
  return data as Product;
}

export async function searchProducts(q: string, limit = 10): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select(`id, sku, name, slug, price, old_price, main_image, rating, badge, brands(name)`)
    .eq("is_active", true)
    .ilike("name", `%${q}%`)
    .limit(limit);
  if (error) return [];
  return (data ?? []) as unknown as Product[];
}


// ─── CATEGORIES ───────────────────────────────────────────────

export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw error;
  return (data ?? []) as Category[];
}

// ─── BRANDS ───────────────────────────────────────────────────

export async function getBrands(): Promise<Brand[]> {
  const { data, error } = await supabase
    .from("brands")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw error;
  return (data ?? []) as Brand[];
}

// ─── BLOG POSTS ───────────────────────────────────────────────

export async function getBlogPosts(limit = 3) {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("id, slug, title, excerpt, image_url, category, read_time")
    .eq("is_published", true)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}
