import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import { createContext } from 'react';

export interface AuthContextValue {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signIn: (
    email: string,
    password: string,
  ) => ReturnType<typeof supabase.auth.signInWithPassword>;
  signUp: (
    email: string,
    password: string,
    name?: string,
  ) => ReturnType<typeof supabase.auth.signUp>;
  signOut: () => ReturnType<typeof supabase.auth.signOut>;
  signInWithGoogle: () => ReturnType<typeof supabase.auth.signInWithOAuth>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
