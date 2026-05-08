/**
 * 3ADM — useProducts hook
 * React Query powered hooks for products, categories, and brands
 */
import { useQuery } from "@tanstack/react-query";
import {
  getProducts,
  getCategories,
  getBrands,
  getBlogPosts,
  getProductBySlug,
  getProductById,
  searchProducts,
} from "@/services/products";

// ─── PRODUCTS LIST ────────────────────────────────────────────
export function useProducts(opts?: Parameters<typeof getProducts>[0]) {
  return useQuery({
    queryKey: [
      "products",
      opts?.limit ?? null,
      opts?.category ?? null,
      opts?.brand ?? null,
      opts?.search ?? null,
      opts?.flash ?? null,
      opts?.featured ?? null,
      opts?.minPrice ?? null,
      opts?.maxPrice ?? null,
      opts?.offset ?? null,
    ],
    queryFn: () => getProducts(opts),
    staleTime: 1000 * 60 * 5,
  });
}

// ─── SINGLE PRODUCT ───────────────────────────────────────────
// Accepts either a UUID (id) or a slug — detects automatically
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function useProduct(idOrSlug: string) {
  return useQuery({
    queryKey: ["product", idOrSlug],
    queryFn: () =>
      UUID_RE.test(idOrSlug)
        ? getProductById(idOrSlug)
        : getProductBySlug(idOrSlug),
    enabled: Boolean(idOrSlug),
    staleTime: 1000 * 60 * 10,
  });
}

// ─── CATEGORIES ───────────────────────────────────────────────
export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    staleTime: 1000 * 60 * 30, // 30 min — categories rarely change
  });
}

// ─── BRANDS ───────────────────────────────────────────────────
export function useBrands() {
  return useQuery({
    queryKey: ["brands"],
    queryFn: getBrands,
    staleTime: 1000 * 60 * 30,
  });
}

// ─── FLASH DEALS ─────────────────────────────────────────────
export function useFlashProducts() {
  return useQuery({
    queryKey: ["products", "flash"],
    queryFn: () => getProducts({ flash: true }),
    staleTime: 1000 * 60 * 2, // 2 min — flash deals refresh more often
  });
}

// ─── FEATURED ────────────────────────────────────────────────
export function useFeaturedProducts(limit = 8) {
  return useQuery({
    queryKey: ["products", "featured", limit],
    queryFn: () => getProducts({ featured: true, limit }),
    staleTime: 1000 * 60 * 5,
  });
}

// ─── SEARCH ───────────────────────────────────────────────────
export function useProductSearch(q: string) {
  return useQuery({
    queryKey: ["products", "search", q],
    queryFn: () => searchProducts(q),
    enabled: q.length >= 2,
    staleTime: 1000 * 30,
  });
}

// ─── BLOG ─────────────────────────────────────────────────────
export function useBlogPosts(limit = 3) {
  return useQuery({
    queryKey: ["blog", limit],
    queryFn: () => getBlogPosts(limit),
    staleTime: 1000 * 60 * 15,
  });
}

// ─── NEW ARRIVALS ─────────────────────────────────────────────
export function useNewProducts(limit = 12) {
  return useQuery({
    queryKey: ["products", "new", limit],
    queryFn: () => getProducts({ limit, featured: true }),
    staleTime: 1000 * 60 * 5,
  });
}
