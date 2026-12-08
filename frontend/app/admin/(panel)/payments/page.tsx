"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { AdminTableSkeleton } from "@/components/Skeleton";
import { Pagination } from "@/components/Pagination";
import { StatusBadge } from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatInr, formatIstDateTime } from "@/lib/format";
import { adminLinkClass, adminTableClass, inputClass, tdClass, thClass } from "@/lib/ui";
import type { Pagination as Page, PaymentRecord } from "@/lib/types";

const STATUS_OPTIONS = ["PENDING", "CAPTURED", "FAILED", "REFUNDED"] as const;

export default function PaymentsPage() {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [page, setPage] = useState<Page>({ page: 1, pageSize: 20, total: 0, totalPages: 1 });
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function load(nextPage = 1, nextStatus = status) {
    setLoading(true);
    const params = new URLSearchParams({ page: String(nextPage), pageSize: "20" });
    if (nextStatus) params.set("status", nextStatus);
    try {
      const result = await apiFetch<{ data: PaymentRecord[]; pagination: Page }>(`/api/admin/payments?${params}`);
      setPayments(result.data);
      setPage(result.pagination);
      setError("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load payments");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(1, "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function applyStatus(nextStatus: string) {
    setStatus(nextStatus);
    load(1, nextStatus).catch((caught) => {
      setError(caught instanceof Error ? caught.message : "Could not load payments");
    });
  }

  return (
    <section>
      <h1 className="text-2xl font-semibold text-stone-950">Payments</h1>

      <form
        className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center"
        onSubmit={(event) => {
          event.preventDefault();
          const selected = new FormData(event.currentTarget).get("status");
          applyStatus(typeof selected === "string" ? selected : "");
        }}
      >
        <select
          name="status"
          className={`${inputClass} sm:max-w-xs`}
          value={status}
          onChange={(event) => applyStatus(event.target.value)}
        >
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((value) => (
            <option key={value} value={value}>{value}</option>
          ))}
        </select>
        <button className="rounded-full bg-emerald-950 px-5 py-3 text-sm font-medium text-white hover:bg-emerald-900 sm:py-0 sm:self-stretch" type="submit">
          Filter
        </button>
      </form>

      {error ? <p className="mt-4 text-sm text-rose-700">{error}</p> : null}
      {loading ? <AdminTableSkeleton columns={8} /> : null}
      {!loading && payments.length === 0 && !error ? (
        <div className="mt-4"><EmptyState title="No payments" body="A payment row is created when Razorpay Checkout is opened." /></div>
      ) : null}

      {!loading && payments.length > 0 ? (
        <div className={adminTableClass}>
          <table className="w-full min-w-[52rem] text-left">
            <thead className="border-b border-stone-100">
              <tr>
                <th className={thClass} style={{ width: 52 }}>#</th>
                <th className={thClass}>Order</th>
                <th className={thClass}>Date</th>
                <th className={thClass}>Razorpay order</th>
                <th className={thClass}>Payment ID</th>
                <th className={thClass}>Method</th>
                <th className={thClass}>Amount</th>
                <th className={thClass}>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {payments.map((payment, index) => (
                <tr key={payment.id} className="hover:bg-stone-50/60">
                  <td className={`${tdClass} text-stone-400`}>{(page.page - 1) * page.pageSize + index + 1}</td>
                  <td className={tdClass}>
                    {payment.orderId ? (
                      <Link href={`/admin/orders/${payment.orderId}`} className={adminLinkClass}>{payment.orderNumber}</Link>
                    ) : (
                      <span className="text-stone-400">{payment.orderNumber}</span>
                    )}
                  </td>
                  <td className={`${tdClass} whitespace-nowrap text-stone-500`}>{formatIstDateTime(payment.createdAt)}</td>
                  <td className={`${tdClass} font-mono text-xs text-stone-600`}>{payment.razorpayOrderId}</td>
                  <td className={`${tdClass} font-mono text-xs text-stone-600`}>{payment.razorpayPaymentId || <span className="text-stone-400">—</span>}</td>
                  <td className={tdClass}>{payment.method || <span className="text-stone-400">—</span>}</td>
                  <td className={`${tdClass} font-medium`}>{formatInr(payment.amount)}</td>
                  <td className={tdClass}><StatusBadge value={payment.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {!loading ? (
        <Pagination page={page.page} totalPages={page.totalPages} onPage={(next) => load(next, status)} />
      ) : null}
    </section>
  );
}
