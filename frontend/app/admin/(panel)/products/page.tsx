"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ActionGroup, DeleteAction, EditAction, ViewAction } from "@/components/admin/AdminActionIcons";
import { AdminModal } from "@/components/admin/AdminModal";
import { MeeshoLink } from "@/components/admin/MeeshoLink";
import { EmptyState } from "@/components/EmptyState";
import { AdminTableSkeleton } from "@/components/Skeleton";
import { apiFetch } from "@/lib/api";
import { formatInr } from "@/lib/format";
import { meeshoListingUrl } from "@/lib/meesho";
import { adminLinkClass, adminTableClass, buttonClass, tdClass, thClass } from "@/lib/ui";
import type { Pagination, Product } from "@/lib/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [viewing, setViewing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);
  const [deletingBusy, setDeletingBusy] = useState(false);

  async function load() {
    const result = await apiFetch<{ data: Product[]; pagination: Pagination }>("/api/admin/products?pageSize=50");
    setProducts(result.data);
  }

  useEffect(() => {
    load()
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load products"))
      .finally(() => setLoading(false));
  }, []);

  async function confirmRemove() {
    if (!deleting) return;
    setDeletingBusy(true);
    try {
      await apiFetch(`/api/admin/products/${deleting.id}`, { method: "DELETE" });
      setDeleting(null);
      if (viewing?.id === deleting.id) setViewing(null);
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not remove product");
    } finally {
      setDeletingBusy(false);
    }
  }

  return (
    <section>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-stone-950">Products</h1>
        <Link href="/admin/products/new" className={buttonClass}>New product</Link>
      </div>

      {error ? <p className="mt-4 text-sm text-rose-700">{error}</p> : null}
      {loading ? <AdminTableSkeleton columns={8} /> : null}
      {!loading && products.length === 0 && !error ? (
        <div className="mt-4"><EmptyState title="No products" body="Create a product to show it on the storefront." /></div>
      ) : null}

      {!loading && products.length > 0 ? (
        <div className={adminTableClass}>
          <table className="w-full min-w-[52rem] text-left">
            <thead className="border-b border-stone-100">
              <tr>
                <th className={thClass} style={{ width: 52 }}>#</th>
                <th className={thClass}>Name</th>
                <th className={thClass}>Meesho ID</th>
                <th className={thClass}>PID</th>
                <th className={thClass}>Your price</th>
                <th className={thClass}>Stock</th>
                <th className={thClass}>Website</th>
                <th className={thClass} />
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {products.map((product, index) => (
                <tr key={product.id} className="hover:bg-stone-50/60">
                  <td className={`${tdClass} text-stone-400`}>{index + 1}</td>
                  <td className={tdClass}>
                    <span className="font-medium">{product.name}</span>
                    {product.category ? <span className="ml-1.5 text-xs text-stone-400">{product.category}</span> : null}
                  </td>
                  <td className={tdClass}>
                    {product.meeshoProductId ? (
                      <MeeshoLink label={product.meeshoProductId} meeshoUrl={product.meeshoUrl} meeshoProductId={product.meeshoProductId} pid={product.pid} className={adminLinkClass} />
                    ) : <span className="text-stone-400">—</span>}
                  </td>
                  <td className={tdClass}>
                    {product.pid ? (
                      <MeeshoLink label={product.pid} meeshoUrl={product.meeshoUrl} meeshoProductId={product.meeshoProductId} pid={product.pid} className={adminLinkClass} />
                    ) : <span className="text-stone-400">—</span>}
                  </td>
                  <td className={`${tdClass} font-medium`}>{formatInr(product.effectivePrice)}</td>
                  <td className={tdClass}>{product.stockQuantity}</td>
                  <td className={tdClass}>
                    <span className={product.status === "ACTIVE" ? "text-emerald-700" : "text-stone-400"}>
                      {product.status === "ACTIVE" ? "Live" : "Hidden"}
                    </span>
                  </td>
                  <td className={tdClass}>
                    <ActionGroup>
                      <ViewAction onClick={() => setViewing(product)} />
                      <EditAction href={`/admin/products/${product.id}`} />
                      <DeleteAction onClick={() => setDeleting(product)} />
                    </ActionGroup>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <AdminModal title="Product details" open={Boolean(viewing)} onClose={() => setViewing(null)}>
        {viewing ? <ProductView product={viewing} /> : null}
      </AdminModal>

      <AdminModal title="Remove product" open={Boolean(deleting)} onClose={() => { if (!deletingBusy) setDeleting(null); }}>
        {deleting ? (
          <div className="space-y-4">
            <p className="leading-6 text-stone-700">
              Remove <span className="font-semibold text-stone-950">{deleting.name}</span>?
            </p>
            <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">
              Ordered products are deactivated instead of deleted, so past orders keep their history.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                disabled={deletingBusy}
                onClick={confirmRemove}
                className="inline-flex items-center justify-center rounded-full bg-rose-700 px-5 py-3 text-sm font-medium text-white hover:bg-rose-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deletingBusy ? "Removing…" : "Remove product"}
              </button>
              <button
                type="button"
                disabled={deletingBusy}
                onClick={() => setDeleting(null)}
                className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-stone-900 hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : null}
      </AdminModal>
    </section>
  );
}

function ProductView({ product }: { product: Product }) {
  const meeshoHref = meeshoListingUrl(product);
  const image = product.images[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image.url} alt={image.alt || product.name} className="h-36 w-36 shrink-0 rounded-2xl bg-stone-100 object-cover" />
        ) : (
          <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-2xl bg-stone-100 text-sm text-stone-400">No image</div>
        )}
        <div className="min-w-0 space-y-1">
          <p className="text-base font-semibold text-stone-950">{product.name}</p>
          <p className="text-stone-500">{product.category || "Uncategorised"} · <span className={product.status === "ACTIVE" ? "text-emerald-700" : "text-stone-400"}>{product.status === "ACTIVE" ? "Live" : "Hidden"}</span></p>
          <p>Price {formatInr(product.effectivePrice)}{product.salePrice ? ` · List ${formatInr(product.price)}` : ""}</p>
          <p>Stock {product.stockQuantity}{product.featured ? " · Featured" : ""}</p>
          {product.sizes.length ? <p>Sizes {product.sizes.join(", ")}</p> : null}
        </div>
      </div>

      <div className="rounded-2xl bg-stone-50 p-4 leading-6">
        <p className="mb-1 font-semibold text-stone-950">Meesho</p>
        <p>Meesho ID {product.meeshoProductId
          ? <MeeshoLink label={product.meeshoProductId} meeshoUrl={product.meeshoUrl} meeshoProductId={product.meeshoProductId} pid={product.pid} className={adminLinkClass} />
          : <span className="text-stone-400">—</span>}
        </p>
        <p>PID {product.pid
          ? <MeeshoLink label={product.pid} meeshoUrl={product.meeshoUrl} meeshoProductId={product.meeshoProductId} pid={product.pid} className={adminLinkClass} />
          : <span className="text-stone-400">—</span>}
        </p>
        <p>Meesho price {product.meeshoPrice ? formatInr(product.meeshoPrice) : <span className="text-stone-400">—</span>}</p>
        {meeshoHref ? (
          <a href={meeshoHref} target="_blank" rel="noreferrer" className={`mt-1 inline-block ${adminLinkClass}`}>Open Meesho product page ↗</a>
        ) : null}
      </div>

      {product.description ? (
        <div>
          <p className="mb-1 font-semibold text-stone-950">Description</p>
          <p className="whitespace-pre-wrap text-stone-600">{product.description}</p>
        </div>
      ) : null}

      {(product.specifications || []).length ? (
        <div>
          <p className="mb-2 font-semibold text-stone-950">Specifications</p>
          <ul className="space-y-1 text-sm text-stone-600">
            {product.specifications.map((spec) => (
              <li key={`${spec.label}-${spec.value}`}>{spec.label}: {spec.value}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2 pt-1">
        <Link href={`/admin/products/${product.id}`} className={buttonClass}>Edit product</Link>
        <Link href={`/products/${product.slug}`} target="_blank" className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-stone-900 hover:bg-stone-100">
          View on store ↗
        </Link>
      </div>
    </div>
  );
}
