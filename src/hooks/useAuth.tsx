/**
 * Wilson Ecommerce — Auth Context Hook
 * Global auth state with user profile and role management
 */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/lib/supabase";
import type { UserProfile } from "@/lib/supabase";
import { getProfile } from "@/services/auth";

interface AuthState {
  user: import("@supabase/supabase-js").User | null;
  profile: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
  isB2B: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthState>({
  user: null,
  profile: null,
  loading: true,
  isAdmin: false,
  isB2B: false,
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<import("@supabase/supabase-js").User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    // Get initial session ONCE
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!mounted) return;
      setUser(session?.user ?? null);
      if (session?.user) {
        const prof = await getProfile(session.user.id);
        if (mounted) setProfile(prof);
      }
      if (mounted) setLoading(false);
    });

    // Listen to auth changes — skip INITIAL_SESSION (already handled above)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!mounted) return;
        // INITIAL_SESSION is handled by getSession() above — skip to avoid double call
        if (event === "INITIAL_SESSION") return;
        setUser(session?.user ?? null);
        if (session?.user) {
          const prof = await getProfile(session.user.id);
          if (mounted) setProfile(prof);
        } else {
          setProfile(null);
        }
        setLoading(false);
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        isAdmin: profile?.role === "admin" || profile?.role === "super_admin",
        isB2B: profile?.role === "b2b" || profile?.role === "admin" || profile?.role === "super_admin",
        signOut: handleSignOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
