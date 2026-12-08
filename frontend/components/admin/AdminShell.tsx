"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { AdminShellSkeleton } from "@/components/Skeleton";
import { apiFetch } from "@/lib/api";
import { STORE_NAME, SUPPORT_EMAIL } from "@/lib/types";
import { cn } from "@/lib/ui";

const links = [
  ["Overview", "/admin"],
  ["Products", "/admin/products"],
  ["Orders", "/admin/orders"],
  ["Customers", "/admin/customers"],
  ["Payments", "/admin/payments"],
  ["Analytics", "/admin/analytics"],
] as const;

function isActive(pathname: string, href: string) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      {open ? (
        <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      )}
    </svg>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    apiFetch("/api/admin/dashboard")
      .then(() => setReady(true))
      .catch(() => router.replace("/admin/login"));
  }, [router]);

  useEffect(() => {
    setNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!navOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [navOpen]);

  async function logout() {
    await apiFetch("/api/admin/auth/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  if (!ready) return <AdminShellSkeleton />;

  const nav = (
    <nav className="flex flex-col gap-1" aria-label="Admin">
      {links.map(([label, href]) => {
        const current = isActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={cn(
              "rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              current ? "bg-emerald-950 text-white" : "text-stone-700 hover:bg-stone-200/80 hover:text-stone-950",
            )}
          >
            {label}
          </Link>
        );
      })}
      <a
        href="https://www.meesho.com/"
        target="_blank"
        rel="noreferrer"
        className="rounded-xl px-3 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-200/80 hover:text-stone-950"
      >
        Open Meesho ↗
      </a>
      <button
        type="button"
        onClick={logout}
        className="mt-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-stone-500 transition-colors hover:bg-stone-200/80 hover:text-stone-950"
      >
        Sign out
      </button>
    </nav>
  );

  return (
    <div className="flex min-h-screen flex-col bg-stone-100 text-stone-950">
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-stone-50/95 backdrop-blur">
        <div className="flex w-full items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link href="/admin" className="shrink-0" aria-label={`${STORE_NAME} admin home`}>
              <Logo titled />
            </Link>
            <span className="hidden rounded-full bg-emerald-950/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-950 sm:inline">
              Admin
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/"
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full border border-stone-300 bg-white px-3 py-1.5 text-sm text-stone-700 hover:bg-stone-100 sm:inline-flex"
            >
              View store
            </Link>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium lg:hidden"
              aria-expanded={navOpen}
              aria-controls="admin-mobile-nav"
              onClick={() => setNavOpen((value) => !value)}
            >
              <MenuIcon open={navOpen} />
              {navOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {navOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin navigation">
          <button
            type="button"
            className="absolute inset-0 bg-stone-950/40"
            aria-label="Close menu"
            onClick={() => setNavOpen(false)}
          />
          <aside
            id="admin-mobile-nav"
            className="absolute left-0 top-0 flex h-dvh max-h-dvh w-[min(18rem,88vw)] flex-col border-r border-stone-200 bg-stone-50 shadow-xl"
          >
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-stone-200 px-4 py-3">
              <Logo titled />
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium"
                onClick={() => setNavOpen(false)}
              >
                <MenuIcon open />
                Close
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3">
              <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-stone-400">Navigation</p>
              {nav}
            </div>
          </aside>
        </div>
      ) : null}

      <div className="flex w-full flex-1 gap-4 px-4 py-4 sm:gap-6 sm:px-6 sm:py-5">
        <aside className="hidden w-52 shrink-0 lg:block">
          <div className="sticky top-20 rounded-2xl border border-stone-200 bg-white p-2">
            <p className="px-3 pb-2 pt-1 text-xs font-semibold uppercase tracking-[0.16em] text-stone-400">Navigation</p>
            {nav}
          </div>
        </aside>
        <main className="min-w-0 flex-1 pb-6">{children}</main>
      </div>

      <footer className="mt-auto border-t border-stone-200 bg-stone-50">
        <div className="flex w-full flex-col gap-3 px-4 py-4 text-sm text-stone-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2">
            <Logo />
            <p>
              {STORE_NAME} admin · staff access only
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/" className="hover:text-stone-950">
              Storefront
            </Link>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-stone-950">
              {SUPPORT_EMAIL}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
