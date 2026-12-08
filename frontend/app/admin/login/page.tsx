"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError, apiFetch } from "@/lib/api";
import { buttonClass, fieldClass, labelClass } from "@/lib/ui";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!password) nextErrors.password = "Enter the password.";
    setFieldErrors(nextErrors);
    if (nextErrors.email || nextErrors.password) return;
    setLoading(true);
    setError("");
    try {
      await apiFetch("/api/admin/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      router.replace("/admin");
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : "Sign in failed");
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4">
      <h1 className="text-3xl font-medium">Admin sign in</h1>
      <p className="mt-2 text-sm text-stone-600">Staff access only. The session cookie is HTTP-only.</p>
      <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
        <label>
          <span className={labelClass}>Email</span>
          <input className={fieldClass(Boolean(fieldErrors.email))} type="email" value={email} aria-invalid={fieldErrors.email ? true : undefined} onChange={(event) => { setEmail(event.target.value); setFieldErrors((current) => ({ ...current, email: undefined })); }} />
          {fieldErrors.email ? <p className="mt-1.5 text-xs font-medium text-rose-700">{fieldErrors.email}</p> : null}
        </label>
        <label>
          <span className={labelClass}>Password</span>
          <input className={fieldClass(Boolean(fieldErrors.password))} type="password" value={password} aria-invalid={fieldErrors.password ? true : undefined} onChange={(event) => { setPassword(event.target.value); setFieldErrors((current) => ({ ...current, password: undefined })); }} />
          {fieldErrors.password ? <p className="mt-1.5 text-xs font-medium text-rose-700">{fieldErrors.password}</p> : null}
        </label>
        {error ? <p className="text-sm text-rose-800">{error}</p> : null}
        <button className={buttonClass} disabled={loading} type="submit">{loading ? "Signing in…" : "Sign in"}</button>
      </form>
    </main>
  );
}
