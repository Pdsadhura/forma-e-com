"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ActionGroup, ViewAction } from "@/components/admin/AdminActionIcons";
import { AdminModal } from "@/components/admin/AdminModal";
import { MeeshoLink } from "@/components/admin/MeeshoLink";
import { EmptyState } from "@/components/EmptyState";
import { AdminTableSkeleton } from "@/components/Skeleton";
import { Pagination } from "@/components/Pagination";
import { StatusBadge } from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatInr, formatIstDateTime } from "@/lib/format";
import { meeshoListingUrl } from "@/lib/meesho";
import { adminLinkClass, adminTableClass, buttonClass, inputClass, tdClass, thClass } from "@/lib/ui";
import type { AdminOrder, Pagination as Page } from "@/lib/types";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [page, setPage] = useState<Page>({ page: 1, pageSize: 20, total: 0, totalPages: 1 });
  const [q, setQ] = useState("");
  const [orderStatus, setOrderStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [viewing, setViewing] = useState<AdminOrder | null>(null);

  async function load(nextPage = page.page) {
    setLoading(true);
    const params = new URLSearchParams({ page: String(nextPage), pageSize: "20" });
    if (q) params.set("q", q);
    if (orderStatus) params.set("orderStatus", orderStatus);
    if (paymentStatus) params.set("paymentStatus", paymentStatus);
    if (from) params.set("from", from);
    if (to) params.set("to", to);
    try {
      const result = await apiFetch<{ data: AdminOrder[]; pagination: Page }>(`/api/admin/orders?${params}`);
      setOrders(result.data);
      setPage(result.pagination);
      setError("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load orders");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section>
      <h1 className="text-2xl font-semibold text-stone-950">Orders</h1>

      <form className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" onSubmit={(event) => { event.preventDefault(); load(1); }}>
        <input className={inputClass} placeholder="Order, name, email, phone" value={q} onChange={(event) => setQ(event.target.value)} />
        <select className={inputClass} value={orderStatus} onChange={(event) => setOrderStatus(event.target.value)}>
          <option value="">All fulfillment</option>
          {["PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select className={inputClass} value={paymentStatus} onChange={(event) => setPaymentStatus(event.target.value)}>
          <option value="">All payments</option>
          {["PENDING", "CAPTURED", "FAILED"].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <input className={inputClass} type="date" value={from} onChange={(event) => setFrom(event.target.value)} />
        <input className={inputClass} type="date" value={to} onChange={(event) => setTo(event.target.value)} />
        <button className="rounded-full bg-emerald-950 px-5 py-3 text-sm font-medium text-white hover:bg-emerald-900 sm:w-fit" type="submit">
          Apply filters
        </button>
      </form>

      {error ? <p className="mt-4 text-sm text-rose-700">{error}</p> : null}
      {loading ? <AdminTableSkeleton columns={9} /> : null}
      {!loading && orders.length === 0 ? (
        <div className="mt-4"><EmptyState title="No orders" body="Paid and unpaid orders will show up here." /></div>
      ) : null}

      {!loading && orders.length > 0 ? (
        <div className={adminTableClass}>
          <table className="w-full min-w-[56rem] text-left">
            <thead className="border-b border-stone-100">
              <tr>
                <th className={thClass} style={{ width: 52 }}>#</th>
                <th className={thClass}>Order</th>
                <th className={thClass}>Date</th>
                <th className={thClass}>Customer</th>
                <th className={thClass}>Products</th>
                <th className={thClass}>Total</th>
                <th className={thClass}>Payment</th>
                <th className={thClass}>Fulfillment</th>
                <th className={thClass} />
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.map((order, index) => (
                <tr key={order.id} className="hover:bg-stone-50/60">
                  <td className={`${tdClass} text-stone-400`}>{(page.page - 1) * page.pageSize + index + 1}</td>
                  <td className={tdClass}>
                    <Link href={`/admin/orders/${order.id}`} className={adminLinkClass}>
                      {order.orderNumber}
                    </Link>
                  </td>
                  <td className={`${tdClass} whitespace-nowrap text-stone-500`}>{formatIstDateTime(order.createdAt)}</td>
                  <td className={tdClass}>
                    <span className="font-medium">{order.customer.name}</span>
                    <br />
                    <span className="text-stone-500">{order.customer.phone}</span>
                  </td>
                  <td className={tdClass} style={{ maxWidth: 200 }}>
                    <span className="block truncate">{order.items.map((i) => i.productName).join(", ") || "—"}</span>
                    <span className="text-stone-500">{order.items.reduce((s, i) => s + i.quantity, 0)} item(s)</span>
                  </td>
                  <td className={`${tdClass} font-medium`}>{formatInr(order.total)}</td>
                  <td className={tdClass}><StatusBadge value={order.paymentStatus} /></td>
                  <td className={tdClass}><StatusBadge value={order.orderStatus} /></td>
                  <td className={tdClass}>
                    <ActionGroup>
                      <ViewAction onClick={() => setViewing(order)} />
                    </ActionGroup>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {!loading ? <Pagination page={page.page} totalPages={page.totalPages} onPage={(next) => load(next)} /> : null}

      <AdminModal
        title={viewing ? `Order ${viewing.orderNumber}` : "Order details"}
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
      >
        {viewing ? <OrderView order={viewing} /> : null}
      </AdminModal>
    </section>
  );
}

function OrderView({ order }: { order: AdminOrder }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <StatusBadge value={order.paymentStatus} />
        <StatusBadge value={order.orderStatus} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-stone-50 p-4 leading-6">
          <p className="mb-1 font-semibold text-stone-950">Customer</p>
          <p>{order.customer.name}</p>
          <p>{order.customer.phone}</p>
          <p>
            <a href={`mailto:${order.customer.email}`} className={adminLinkClass}>{order.customer.email}</a>
          </p>
          <p className="mt-2 text-stone-500">{formatIstDateTime(order.createdAt)}</p>
        </div>
        <div className="rounded-2xl bg-stone-50 p-4 leading-6">
          <p className="mb-1 font-semibold text-stone-950">Totals</p>
          <p>Subtotal {formatInr(order.subtotal)}</p>
          <p>Shipping {formatInr(order.shippingAmount)}</p>
          <p className="font-medium">Total {formatInr(order.total)}</p>
        </div>
      </div>

      <div>
        <p className="mb-3 font-semibold text-stone-950">Ordered products</p>
        <ul className="space-y-3">
          {order.items.map((item) => {
            const href = meeshoListingUrl(item);
            return (
              <li key={`${item.productId}-${item.size || ""}-${item.productName}`} className="rounded-2xl border border-stone-100 p-4 leading-6">
                <p className="font-medium text-stone-950">
                  {item.productName}{item.size ? ` · ${item.size}` : ""} × {item.quantity}
                </p>
                <p className="text-stone-600">Line total {formatInr(item.lineTotal)} · Unit {formatInr(item.unitPrice)}</p>
                {item.meeshoProductId ? (
                  <p>Meesho ID <MeeshoLink label={item.meeshoProductId} meeshoUrl={item.meeshoUrl} meeshoProductId={item.meeshoProductId} pid={item.pid} /></p>
                ) : null}
                {item.pid ? (
                  <p>PID <MeeshoLink label={item.pid} meeshoUrl={item.meeshoUrl} meeshoProductId={item.meeshoProductId} pid={item.pid} /></p>
                ) : null}
                {item.meeshoPrice ? (
                  <p>Meesho price {formatInr(item.meeshoPrice)}{item.margin ? ` · Margin ${formatInr(item.margin)}` : ""}</p>
                ) : null}
                {href ? (
                  <a href={href} target="_blank" rel="noreferrer" className={`mt-1 inline-block ${adminLinkClass}`}>
                    Open Meesho listing ↗
                  </a>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>

      <Link href={`/admin/orders/${order.id}`} className={buttonClass}>
        Open full order
      </Link>
    </div>
  );
}
