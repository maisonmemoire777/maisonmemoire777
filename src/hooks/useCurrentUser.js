import { useEffect, useMemo, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export function useCurrentUser() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      // Fallback: fake owner (keeps the app usable without Supabase)
      setUser({ id: 'local', email: 'local@untilwemeet', name: 'Sri', role: 'owner' });
      setIsLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      const u = data.session?.user;
      setUser(
        u
          ? {
              id: u.id,
              email: u.email,
              name: u.user_metadata?.name || u.email?.split('@')[0] || 'Sri',
              role: 'owner',
            }
          : null,
      );
      setIsLoading(false);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user;
      setUser(
        u
          ? {
              id: u.id,
              email: u.email,
              name: u.user_metadata?.name || u.email?.split('@')[0] || 'Sri',
              role: 'owner',
            }
          : null,
      );
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  return useMemo(
    () => ({
      user,
      isLoading,
      isOwner: Boolean(user),
      canModify: Boolean(user),
      canDelete: Boolean(user),
      ...(user || {}),
    }),
    [user, isLoading],
  );
}

export default useCurrentUser;
