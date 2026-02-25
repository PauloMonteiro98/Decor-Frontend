'use client';

import { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthContextData {
  user: User | null;
  signIn: (credentials: { email: string; password: string }) => Promise<void>;
  signOut: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext({} as AuthContextData);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const isAuthenticated = !!user;

  useEffect(() => {
    const token = localStorage.getItem('@DecorApp:token');
    if (token) {
      api.get('/auth/me')
        .then(res => setUser(res.data.seuPerfil))
        .catch(() => signOut());
    }
  }, []);

  async function signIn({ email, password }: any) {
    const res = await api.post('/auth/login', { email, password });
    localStorage.setItem('@DecorApp:token', res.data.token);
    setUser(res.data.user);
    router.push('/');
  }

  function signOut() {
    localStorage.removeItem('@DecorApp:token');
    setUser(null);
    router.push('/login');
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signOut, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);