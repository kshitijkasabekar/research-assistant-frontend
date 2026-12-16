const DEFAULT_API_URL = "http://localhost:8000";

export function getApiUrl(): string {
  const url = process.env.NEXT_PUBLIC_API_URL ?? DEFAULT_API_URL;
  return url.replace(/\/$/, "");
}
