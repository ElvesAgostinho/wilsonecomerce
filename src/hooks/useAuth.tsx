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
  // Track which user ID we've already fetched the profile for — prevents duplicate calls
  const fetchedForRef = useRef<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const fetchProfileOnce = async (userId: string) => {
      // Skip if we already have profile data for this user
      if (fetchedForRef.current === userId) return;
      fetchedForRef.current = userId;
      const prof = await getProfile(userId);
      if (mounted) setProfile(prof);
    };

    // Get initial session — single call, no duplication
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!mounted) return;
      setUser(session?.user ?? null);
      if (session?.user) {
        await fetchProfileOnce(session.user.id);
      }
      if (mounted) setLoading(false);
    });

    // Listen to auth state changes — only handle meaningful events
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!mounted) return;
        // Skip INITIAL_SESSION — handled by getSession above
        // Skip TOKEN_REFRESHED — user hasn't changed, no need to re-fetch profile
        if (event === "INITIAL_SESSION" || event === "TOKEN_REFRESHED") return;

        const newUser = session?.user ?? null;
        setUser(newUser);

        if (newUser) {
          // Only fetch profile if user ID actually changed
          if (fetchedForRef.current !== newUser.id) {
            await fetchProfileOnce(newUser.id);
          }
        } else {
          // Signed out — clear everything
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
    await supabase.auth.signOut();
    fetchedForRef.current = null;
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
