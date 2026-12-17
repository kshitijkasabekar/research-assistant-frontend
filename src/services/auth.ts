import { getApiUrl } from "./config";

const TOKEN_KEY = "ra_access_token";

let memoryToken: string | null = null;
let unauthorizedHandler: (() => void) | null = null;

export class UnauthorizedError extends Error {
  constructor(message = "Session expired. Please sign in again.") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}

export function notifyUnauthorized(): void {
  clearAccessToken();
  unauthorizedHandler?.();
}

export function getAccessToken(): string | null {
  if (memoryToken) return memoryToken;
  if (typeof window === "undefined") return null;

  try {
    memoryToken = window.localStorage.getItem(TOKEN_KEY);
  } catch {
    memoryToken = null;
  }
  return memoryToken;
}

export function setAccessToken(token: string): void {
  memoryToken = token;
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // Persistence failed; in-memory token still works for this session.
  }
}

export function clearAccessToken(): void {
  memoryToken = null;
  if (typeof window === "undefined") return;

  try {
    window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Ignore storage errors on logout.
  }
}

export function getAuthHeaders(token?: string | null): HeadersInit {
  const accessToken = token ?? getAccessToken();
  if (!accessToken) return {};
  return { Authorization: `Bearer ${accessToken}` };
}

export function decodeUsername(token: string): string | null {
  try {
    const payloadPart = token.split(".")[1];
    if (!payloadPart) return null;

    const normalized = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(
      normalized.length + ((4 - (normalized.length % 4)) % 4),
      "="
    );
    const json = atob(padded);
    const payload = JSON.parse(json) as {
      username?: unknown;
      sub?: unknown;
    };

    if (typeof payload.username === "string" && payload.username.trim()) {
      return payload.username;
    }
    if (typeof payload.sub === "string" && payload.sub.trim()) {
      return payload.sub;
    }
    return null;
  } catch {
    return null;
  }
}

export type LoginResult = {
  access_token: string;
  token_type: string;
};

export async function loginRequest(
  username: string,
  password: string
): Promise<LoginResult> {
  const res = await fetch(`${getApiUrl()}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (res.status === 401) {
    let detail = "Invalid username or password";
    try {
      const body = (await res.json()) as { detail?: unknown };
      if (typeof body.detail === "string" && body.detail.trim()) {
        detail = body.detail;
      }
    } catch {
      // Keep default message.
    }
    throw new Error(detail);
  }

  if (!res.ok) {
    throw new Error(`Login failed: ${res.status}`);
  }

  const data = (await res.json()) as Partial<LoginResult>;
  if (!data.access_token || typeof data.access_token !== "string") {
    throw new Error("Login response missing access token");
  }

  return {
    access_token: data.access_token,
    token_type: data.token_type ?? "bearer",
  };
}
