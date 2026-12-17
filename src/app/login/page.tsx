"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const { ready, isAuthenticated, login } = useAuth();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (ready && isAuthenticated) {
      router.replace("/");
    }
  }, [ready, isAuthenticated, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const nextUsername = username.trim();
    if (!nextUsername || !password) {
      setError("Enter both username and password");
      return;
    }

    setSubmitting(true);
    try {
      await login(nextUsername, password);
      router.replace("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (!ready || isAuthenticated) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-sm text-slate-500">Loading…</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md animate-fade-in">
        <header className="mb-8">
          <p className="text-sm font-medium tracking-wide text-blue-700 mb-2">
            Research synthesis
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
            Sign in
          </h1>
          <p className="text-slate-600 mt-3 leading-relaxed">
            Use your Research Assistant credentials to continue.
          </p>
        </header>

        <form
          onSubmit={(event) => void handleSubmit(event)}
          className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm space-y-4"
        >
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              autoComplete="username"
              className="w-full border border-slate-200 rounded-lg px-4 py-3 bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition text-slate-900 placeholder-slate-400"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError("");
              }}
              disabled={submitting}
              placeholder="Username"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              className="w-full border border-slate-200 rounded-lg px-4 py-3 bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition text-slate-900 placeholder-slate-400"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              disabled={submitting}
              placeholder="Password"
            />
          </div>

          {error && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm font-medium text-red-800">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full px-6 py-3.5 bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white font-semibold rounded-lg transition"
          >
            {submitting ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}
