import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import {
  AppData,
  DEFAULT_APP_DATA,
} from '../types';

const LOCAL_STORAGE_KEY = 'rungs_app_data';

export type AuthMode = 'supabase' | 'local';

interface UseAppDataReturn {
  data: AppData;
  updateData: (updates: Partial<AppData>) => Promise<void>;
  isLoading: boolean;
  authMode: AuthMode;
  isAuthenticated: boolean;
  signOut: () => Promise<void>;
}

export function useAppData(): UseAppDataReturn {
  const [data, setData] = useState<AppData>(DEFAULT_APP_DATA);
  const [isLoading, setIsLoading] = useState(true);
  const [authMode, setAuthMode] = useState<AuthMode>('local');
  const [userId, setUserId] = useState<string | null>(null);

  // Load initial data
  useEffect(() => {
    async function loadData() {
      try {
        const { data: { session } } = await supabase.auth.getSession();

        if (session?.user) {
          setAuthMode('supabase');
          setUserId(session.user.id);

          // Load from Supabase
          const { data: userData, error } = await supabase
            .from('user_data')
            .select('data')
            .eq('user_id', session.user.id)
            .maybeSingle();

          if (userData?.data) {
            setData({
              ...DEFAULT_APP_DATA,
              ...userData.data,
            });
          }
        } else {
          // Load from localStorage
          setAuthMode('local');
          const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
          if (stored) {
            try {
              const parsed = JSON.parse(stored);
              setData({
                ...DEFAULT_APP_DATA,
                ...parsed,
              });
            } catch {
              setData(DEFAULT_APP_DATA);
            }
          }
        }
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          setAuthMode('supabase');
          setUserId(session.user.id);

          const { data: userData } = await supabase
            .from('user_data')
            .select('data')
            .eq('user_id', session.user.id)
            .maybeSingle();

          if (userData?.data) {
            setData({
              ...DEFAULT_APP_DATA,
              ...userData.data,
            });
          }
        } else if (event === 'SIGNED_OUT') {
          setAuthMode('local');
          setUserId(null);
          const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
          if (stored) {
            try {
              const parsed = JSON.parse(stored);
              setData({
                ...DEFAULT_APP_DATA,
                ...parsed,
              });
            } catch {
              setData(DEFAULT_APP_DATA);
            }
          } else {
            setData(DEFAULT_APP_DATA);
          }
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const updateData = useCallback(async (updates: Partial<AppData>) => {
    const newData = {
      ...data,
      ...updates,
    };

    setData(newData);

    if (authMode === 'supabase' && userId) {
      await supabase
        .from('user_data')
        .upsert(
          {
            user_id: userId,
            data: newData,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'user_id' }
        );
    } else {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newData));
    }
  }, [data, authMode, userId]);

  const signOut = useCallback(async () => {
    if (authMode === 'supabase') {
      await supabase.auth.signOut();
    }
  }, [authMode]);

  return {
    data,
    updateData,
    isLoading,
    authMode,
    isAuthenticated: authMode === 'supabase',
    signOut,
  };
}
