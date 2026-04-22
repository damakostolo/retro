import { createContext, useEffect, useMemo, useState } from 'react';
import { authStorage } from '../services/api/client';
import { retroApi } from '../services/api/retroApi';
import type { Comment, User, WishlistItem } from '../types/models';

interface AuthContextValue {
  initialized: boolean;
  loading: boolean;
  token: string | null;
  user: User | null;
  wishlist: WishlistItem[];
  comments: Comment[];
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (payload: { email: string; password: string }) => Promise<void>;
  register: (payload: {
    username: string;
    email: string;
    password: string;
    avatarUrl?: string;
  }) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
  updateProfile: (payload: { username?: string; email?: string; avatarUrl?: string }) => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [initialized, setInitialized] = useState(false);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState<string | null>(authStorage.getToken());
  const [user, setUser] = useState<User | null>(null);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);

  const applyAuthState = (nextToken: string, nextUser: User) => {
    authStorage.setToken(nextToken);
    setToken(nextToken);
    setUser(nextUser);
  };

  const refreshProfile = async () => {
    if (!authStorage.getToken()) {
      setUser(null);
      setWishlist([]);
      setComments([]);
      return;
    }

    const data = await retroApi.me();
    setUser(data.user);
    setWishlist(data.wishlist);
    setComments(data.comments);
  };

  const login = async (payload: { email: string; password: string }) => {
    setLoading(true);
    try {
      const data = await retroApi.login(payload);
      applyAuthState(data.token, data.user);
      await refreshProfile();
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload: {
    username: string;
    email: string;
    password: string;
    avatarUrl?: string;
  }) => {
    setLoading(true);
    try {
      const data = await retroApi.register(payload);
      applyAuthState(data.token, data.user);
      await refreshProfile();
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (payload: { username?: string; email?: string; avatarUrl?: string }) => {
    setLoading(true);
    try {
      const data = await retroApi.updateProfile(payload);
      applyAuthState(data.token, data.user);
      await refreshProfile();
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authStorage.clearToken();
    setToken(null);
    setUser(null);
    setWishlist([]);
    setComments([]);
  };

  useEffect(() => {
    const bootstrap = async () => {
      try {
        if (authStorage.getToken()) {
          await refreshProfile();
          setToken(authStorage.getToken());
        }
      } catch {
        logout();
      } finally {
        setInitialized(true);
      }
    };

    void bootstrap();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      initialized,
      loading,
      token,
      user,
      wishlist,
      comments,
      isAuthenticated: Boolean(user && token),
      isAdmin: user?.role === 'ADMIN',
      login,
      register,
      logout,
      refreshProfile,
      updateProfile,
    }),
    [initialized, loading, token, user, wishlist, comments]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
