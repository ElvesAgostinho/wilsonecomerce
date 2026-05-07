/**
 * Wilson Ecommerce — Auth Service
 * Supabase Auth with role-based access (cliente / admin / b2b)
 */
import { supabase } from "@/lib/supabase";
import type { UserProfile } from "@/lib/supabase";

// ─── SIGN UP ──────────────────────────────────────────────────
export async function signUp(
  email: string,
  password: string,
  fullName: string,
) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });
  if (error) throw error;
  return data;
}

// ─── SIGN IN ──────────────────────────────────────────────────
export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
}

// ─── SIGN OUT ─────────────────────────────────────────────────
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

// ─── GET SESSION ──────────────────────────────────────────────
export async function getSession() {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return session;
}

// ─── GET PROFILE ──────────────────────────────────────────────
export async function getProfile(userId: string): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from("user_profiles")
    .select("*")
    .eq("id", userId)
    .single();
  if (error) return null;
  return data as UserProfile;
}

// ─── UPDATE PROFILE ───────────────────────────────────────────
export async function updateProfile(
  userId: string,
  updates: Partial<UserProfile>,
) {
  const { data, error } = await supabase
    .from("user_profiles")
    .update(updates)
    .eq("id", userId)
    .select()
    .single();
  if (error) throw error;
  return data as UserProfile;
}

// ─── RESET PASSWORD ───────────────────────────────────────────
export async function resetPassword(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/conta/reset-password`,
  });
  if (error) throw error;
}

// ─── AUTH STATE HOOK HELPER ───────────────────────────────────
export function onAuthStateChange(
  callback: (user: Awaited<ReturnType<typeof getProfile>>) => void,
) {
  return supabase.auth.onAuthStateChange(async (_event, session) => {
    if (session?.user) {
      const profile = await getProfile(session.user.id);
      callback(profile);
    } else {
      callback(null);
    }
  });
}
