"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { AdminTableSkeleton } from "@/components/Skeleton";
import { Pagination } from "@/components/Pagination";
import { apiFetch } from "@/lib/api";
import { adminLinkClass, adminTableClass, inputClass, tdClass, thClass } from "@/lib/ui";
import type { Customer, Pagination as Page } from "@/lib/types";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [page, setPage] = useState<Page>({ page: 1, pageSize: 20, total: 0, totalPages: 1 });
  const [q, setQ] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function load(nextPage = 1, query = q) {
    setLoading(true);
    const params = new URLSearchParams({ page: String(nextPage), pageSize: "20" });
    if (query) params.set("q", query);
    try {
      const result = await apiFetch<{ data: Customer[]; pagination: Page }>(`/api/admin/customers?${params}`);
      setCustomers(result.data);
      setPage(result.pagination);
      setError("");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load().catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load customers"));
  }, []);

  return (
    <section>
      <h1 className="text-2xl font-semibold text-stone-950">Customers</h1>

      <form className="mt-5 flex gap-2" onSubmit={(event) => { event.preventDefault(); load(1).catch((caught) => setError(caught.message)); }}>
        <input className={`${inputClass} max-w-xs`} placeholder="Name, email, or phone" value={q} onChange={(event) => setQ(event.target.value)} />
        <button className="rounded-full bg-emerald-950 px-5 py-3 text-sm font-medium text-white hover:bg-emerald-900" type="submit">Search</button>
      </form>

      {error ? <p className="mt-4 text-sm text-rose-700">{error}</p> : null}
      {loading ? <AdminTableSkeleton columns={4} /> : null}
      {!loading && customers.length === 0 && !error ? (
        <div className="mt-4"><EmptyState title="No customers yet" body="A customer record is created when someone checks out." /></div>
      ) : null}

      {!loading && customers.length > 0 ? (
        <div className={adminTableClass}>
          <table className="w-full min-w-[36rem] text-left">
            <thead className="border-b border-stone-100">
              <tr>
                <th className={thClass} style={{ width: 52 }}>#</th>
                <th className={thClass}>Name</th>
                <th className={thClass}>Email</th>
                <th className={thClass}>Phone</th>
                <th className={thClass}>Orders</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {customers.map((customer, index) => (
                <tr key={customer.id} className="hover:bg-stone-50/60">
                  <td className={`${tdClass} text-stone-400`}>{(page.page - 1) * page.pageSize + index + 1}</td>
                  <td className={tdClass}>
                    <Link href={`/admin/customers/${customer.id}`} className={adminLinkClass}>{customer.name}</Link>
                  </td>
                  <td className={tdClass}>
                    <a href={`mailto:${customer.email}`} className={adminLinkClass}>{customer.email}</a>
                  </td>
                  <td className={tdClass}>{customer.phone}</td>
                  <td className={tdClass}>{customer.orders}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {!loading ? <Pagination page={page.page} totalPages={page.totalPages} onPage={(next) => load(next)} /> : null}
    </section>
  );
}
