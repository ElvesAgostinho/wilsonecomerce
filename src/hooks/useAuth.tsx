/**
 * Wilson Ecommerce — Auth Context Hook
 * Global auth state with user profile and role management
 */
import { createContext, useContext, useEffect, useState, useRef, type ReactNode } from "react";
import { supabase } from "@/lib/supabase";
import type { UserProfile } from "@/lib/supabase";
import { getProfile } from "@/services/auth";

interface AuthState {
  user: import("@supabase/supabase-js").User | null;
  profile: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
  isB2B: boolean;
  isLoggingOut: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthState>({
  user: null,
  profile: null,
  loading: true,
  isAdmin: false,
  isB2B: false,
  isLoggingOut: false,
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<import("@supabase/supabase-js").User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const fetchedForRef = useRef<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const fetchProfileOnce = async (userId: string) => {
      if (fetchedForRef.current === userId) return;
      fetchedForRef.current = userId;
      try {
        const prof = await getProfile(userId);
        if (mounted) setProfile(prof);
      } catch (err) {
        console.error("Error fetching profile", err);
        if (mounted) setProfile(null);
      }
    };

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!mounted) return;
      setUser(session?.user ?? null);
      if (session?.user) {
        await fetchProfileOnce(session.user.id);
      }
      if (mounted) setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!mounted) return;
        if (event === "INITIAL_SESSION" || event === "TOKEN_REFRESHED") return;

        const newUser = session?.user ?? null;
        setUser(newUser);

        if (newUser) {
          if (fetchedForRef.current !== newUser.id) {
            await fetchProfileOnce(newUser.id);
          }
        } else {
          fetchedForRef.current = null;
          setProfile(null);
        }
        if (mounted) setLoading(false);
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    setIsLoggingOut(true);
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.warn("SignOut API failed, clearing local state anyway", err);
    }
    fetchedForRef.current = null;
    setUser(null);
    setProfile(null);
  };

  const isAdmin = profile?.role === "admin" || profile?.role === "super_admin";
  const isB2B = profile?.role === "b2b" || isAdmin;

  return (
    <AuthContext.Provider value={{ user, profile, loading, isAdmin, isB2B, isLoggingOut, signOut: handleSignOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
