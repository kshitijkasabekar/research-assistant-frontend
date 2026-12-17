"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  clearAccessToken,
  decodeUsername,
  getAccessToken,
  loginRequest,
  setAccessToken,
  setUnauthorizedHandler,
} from "../services/auth";

type AuthContextValue = {
  token: string | null;
  username: string | null;
  isAuthenticated: boolean;
  ready: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const redirectToLogin = useCallback(() => {
    if (pathname !== "/login") {
      router.replace("/login");
    }
  }, [pathname, router]);

  useEffect(() => {
    setToken(getAccessToken());
    setReady(true);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setToken(null);
      redirectToLogin();
    });

    return () => setUnauthorizedHandler(null);
  }, [redirectToLogin]);

  const login = useCallback(async (username: string, password: string) => {
    const result = await loginRequest(username, password);
    setAccessToken(result.access_token);
    setToken(result.access_token);
  }, []);

  const logout = useCallback(() => {
    clearAccessToken();
    setToken(null);
    router.replace("/login");
  }, [router]);

  const username = useMemo(
    () => (token ? decodeUsername(token) : null),
    [token]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      username,
      isAuthenticated: Boolean(token),
      ready,
      login,
      logout,
    }),
    [token, username, ready, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
