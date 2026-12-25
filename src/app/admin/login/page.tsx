"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function LoginForm() {
  const searchParams = useSearchParams();
  const requestedNext = searchParams.get("next");
  const next = requestedNext?.startsWith("/admin/") && !requestedNext.startsWith("//")
    ? requestedNext
    : "/admin/dashboard";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [formRenderedAt] = useState(() => Date.now());

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget as HTMLFormElement);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password, formRenderedAt, honeypot: String(form.get("company") ?? "") }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(body.error ?? "Unable to sign in. Please try again.");
        setLoading(false);
        return;
      }
      window.location.assign(next);
    } catch {
      setError("Sign-in is temporarily unavailable. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface-ivory">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded border border-surface-charcoal/10 p-6">
        <h1 className="text-2xl font-semibold">Admin Login</h1>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <label className="sr-only" aria-hidden="true">Leave this field empty<input name="company" tabIndex={-1} autoComplete="off" /></label>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded border px-3 py-2" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded border px-3 py-2" required />
        </div>
        <button type="submit" disabled={loading} className="w-full rounded bg-brand-emerald px-4 py-2 text-white disabled:opacity-50">
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </main>
  );
}


export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}><LoginForm /></Suspense>
  );
}

