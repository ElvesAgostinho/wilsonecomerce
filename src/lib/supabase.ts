import { createClient } from "@supabase/supabase-js";

// Use env vars with hardcoded fallback so dev works even without .env
const SUPABASE_URL =
  (typeof import.meta !== "undefined" && (import.meta as any).env?.VITE_SUPABASE_URL) ||
  "https://gfbykutcliwazsjlqtlq.supabase.co";
const SUPABASE_ANON_KEY =
  (typeof import.meta !== "undefined" && (import.meta as any).env?.VITE_SUPABASE_ANON_KEY) ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdmYnlrdXRjbGl3YXpzamxxdGxxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgxODUyMjYsImV4cCI6MjA5Mzc2MTIyNn0.kDjsJAFESVdjE96oroLNWy1YL8ITrqHB1sz3HXlXvKc";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false, // Disable in SSR to prevent URL parsing issues
  },
  global: {
    headers: { "x-application-name": "wilson-ecommerce" },
  },
});

// ──────────────────────────────────────────────
// TYPE HELPERS (derived from DB schema)
// ──────────────────────────────────────────────
export type UserRole = "cliente" | "admin" | "b2b" | "super_admin";
export type OrderStatus =
  | "pendente"
  | "confirmado"
  | "em_preparacao"
  | "enviado"
  | "entregue"
  | "cancelado"
  | "devolvido";
export type PaymentStatus =
  | "pendente"
  | "processando"
  | "aprovado"
  | "rejeitado"
  | "reembolsado";
export type PaymentMethod =
  | "multicaixa"
  | "bfa"
  | "bai"
  | "bic"
  | "tpa"
  | "transferencia"
  | "dinheiro";

export interface Brand {
  id: string;
  slug: string;
  name: string;
  logo_url?: string;
  is_active: boolean;
  sort_order: number;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  icon?: string;
  is_active: boolean;
  sort_order: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  description?: string;
  long_desc?: string;
  brand_id?: string;
  category_id?: string;
  price: number;
  old_price?: number;
  stock: number;
  badge?: "Novo" | "Promo" | "Top" | "B2B";
  is_flash: boolean;
  is_active: boolean;
  is_featured: boolean;
  main_image?: string;
  images: string[];
  rating: number;
  reviews_count: number;
  sales_count: number;
  specs: Record<string, unknown>;
  tags?: string[];
  brands?: Brand;
  categories?: Category;
}

export interface Order {
  id: string;
  order_number: string;
  user_id?: string;
  status: OrderStatus;
  subtotal: number;
  shipping_cost: number;
  discount: number;
  iva: number;
  total: number;
  notes?: string;
  shipping_addr?: Record<string, unknown>;
  created_at: string;
}

export interface UserProfile {
  id: string;
  full_name: string;
  phone?: string;
  role: UserRole;
  province?: string;
  avatar_url?: string;
  whatsapp?: string;
  b2b_company?: string;
  b2b_discount: number;
}
