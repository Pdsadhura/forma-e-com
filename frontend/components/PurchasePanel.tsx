"use client";

import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { Price } from "./Price";
import { rememberCartReturn, useCart } from "@/lib/cart";
import { productEvent, trackMeta } from "@/lib/meta";
import { buttonClass, cn } from "@/lib/ui";
import type { Product } from "@/lib/types";

type Flight = {
  id: number;
  image?: string;
  from: DOMRect;
  to: DOMRect;
};

export function PurchasePanel({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem, noticeAdd } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("");
  const [message, setMessage] = useState("");
  const [added, setAdded] = useState(false);
  const [flight, setFlight] = useState<Flight | null>(null);
  const addedTimer = useRef<number | null>(null);
  const sizes = product.sizes || [];
  const needsSize = sizes.length > 0;
  const max = Math.min(10, product.stockQuantity);

  useEffect(() => {
    trackMeta("ViewContent", productEvent(product));
  }, [product]);

  useEffect(() => () => {
    if (addedTimer.current) window.clearTimeout(addedTimer.current);
  }, []);

  function item() {
    return {
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.effectivePrice,
      image: product.images[0]?.url,
      size: needsSize ? size : undefined,
      quantity,
    };
  }

  function openCart() {
    rememberCartReturn();
    router.push("/cart");
  }

  function markAdded() {
    setAdded(true);
    setMessage("");
    if (addedTimer.current) window.clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => setAdded(false), 1600);
  }

  function add(event: MouseEvent<HTMLButtonElement>) {
    if (needsSize && !size) {
      setMessage("Choose a size");
      return;
    }
    const next = item();
    addItem(next, "add");
    trackMeta("AddToCart", { ...productEvent(product), quantity });
    markAdded();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const photo = document.querySelector("[data-product-photo]");
    const cart = document.querySelector("[data-cart-target]");
    const from = photo?.getBoundingClientRect() || event.currentTarget.getBoundingClientRect();
    const to = cart?.getBoundingClientRect();
    if (reduced || !to || from.width === 0) {
      noticeAdd();
      return;
    }
    setFlight({ id: Date.now(), image: next.image, from, to });
  }

  function buy() {
    if (needsSize && !size) {
      setMessage("Choose a size");
      return;
    }
    addItem(item(), "buy");
    trackMeta("AddToCart", { ...productEvent(product), quantity });
    openCart();
  }

  return (
    <div className="pb-24 sm:pb-0">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-900">{product.category}</p>
      <h1 className="mt-2 break-words text-3xl font-medium tracking-tight text-stone-950 sm:text-4xl">{product.name}</h1>
      <Price price={product.price} salePrice={product.salePrice} className="mt-4 text-lg" />
      <p className="mt-3 text-sm text-stone-600">
        {product.inStock ? `${product.stockQuantity} in stock` : "Out of stock"}
      </p>
      <p className="mt-6 max-w-prose leading-7 text-stone-700">{product.description}</p>
      {product.specifications?.length ? (
        <dl className="mt-6 divide-y divide-stone-200 border-y border-stone-200 text-sm">
          {product.specifications.map((spec) => (
            <div key={spec.label} className="flex items-start justify-between gap-4 py-2">
              <dt className="min-w-0 text-stone-500">{spec.label}</dt>
              <dd className="min-w-0 max-w-[60%] break-words text-right font-medium text-stone-950">{spec.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {needsSize ? (
        <div className="mt-6">
          <p className="text-sm font-medium">Size</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {sizes.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => { setSize(option); setMessage(""); }}
                className={size === option
                  ? "rounded-full bg-emerald-950 px-4 py-2 text-sm text-white"
                  : "rounded-full border border-stone-300 px-4 py-2 text-sm text-stone-900"}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      <div className="mt-6 flex items-center gap-3">
        <label htmlFor="quantity" className="text-sm font-medium">Quantity</label>
        <div className="flex items-center rounded-full border border-stone-300">
          <button type="button" className="px-3 py-2" onClick={() => setQuantity((value) => Math.max(1, value - 1))} disabled={!product.inStock} aria-label="Decrease quantity">−</button>
          <input
            id="quantity"
            value={quantity}
            onChange={(event) => setQuantity(Math.max(1, Math.min(max || 1, Number(event.target.value) || 1)))}
            className="w-12 bg-transparent text-center text-base outline-none"
            inputMode="numeric"
          />
          <button type="button" className="px-3 py-2" onClick={() => setQuantity((value) => Math.min(max, value + 1))} disabled={!product.inStock || quantity >= max} aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div className="mt-6 hidden gap-3 sm:flex">
        <button type="button" className={buttonClass} onClick={buy} disabled={!product.inStock || (needsSize && !size)}>Buy now</button>
        <AddButton added={added} onClick={add} disabled={!product.inStock || (needsSize && !size)} label="Add to cart" addedLabel="Added" />
      </div>
      {message ? <p className="mt-3 text-sm text-emerald-900">{message}</p> : null}
      {added ? (
        <p className="mt-3 hidden items-center gap-1.5 text-sm font-medium text-emerald-900 motion-safe:animate-pop-in sm:inline-flex" aria-live="polite">
          <CheckIcon />
          In your cart
        </p>
      ) : null}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-stone-200 bg-white p-3 sm:hidden">
        <div className="mx-auto flex max-w-6xl gap-2">
          <AddButton added={added} onClick={add} disabled={!product.inStock || (needsSize && !size)} label="Add" addedLabel="Added" compact />
          <button type="button" className={`${buttonClass} flex-1`} onClick={buy} disabled={!product.inStock || (needsSize && !size)}>Buy now</button>
        </div>
      </div>
      {flight ? <CartFlight key={flight.id} flight={flight} onDone={() => { noticeAdd(); setFlight(null); }} /> : null}
    </div>
  );
}

function AddButton({
  added,
  onClick,
  disabled,
  label,
  addedLabel,
  compact = false,
}: {
  added: boolean;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
  disabled: boolean;
  label: string;
  addedLabel: string;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-live="polite"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition duration-300 disabled:cursor-not-allowed disabled:opacity-50",
        compact && "px-4",
        added
          ? "border-emerald-950 bg-emerald-950 text-white motion-safe:animate-cart-pop"
          : "border-stone-300 bg-white text-stone-900 hover:bg-stone-100",
      )}
    >
      {added ? <CheckIcon /> : null}
      {added ? addedLabel : label}
    </button>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
      <path d="m4.5 10.4 3.2 3.2 7.8-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CartFlight({ flight, onDone }: { flight: Flight; onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const size = 112;
    const startX = flight.from.left + flight.from.width / 2 - size / 2;
    const startY = flight.from.top + flight.from.height / 2 - size / 2;
    const endX = flight.to.left + flight.to.width / 2 - 18;
    const endY = flight.to.top + flight.to.height / 2 - 18;
    const midX = startX + (endX - startX) * 0.45;
    const midY = Math.min(startY, endY) - 72;
    const animation = node.animate(
      [
        { transform: `translate(${startX}px, ${startY}px) scale(1) rotate(0deg)`, opacity: 1, offset: 0 },
        { transform: `translate(${midX}px, ${midY}px) scale(0.72) rotate(-10deg)`, opacity: 1, offset: 0.46 },
        { transform: `translate(${endX}px, ${endY}px) scale(0.18) rotate(8deg)`, opacity: 0.2, offset: 1 },
      ],
      { duration: 780, easing: "cubic-bezier(0.22, 0.8, 0.24, 1)", fill: "both" },
    );
    animation.onfinish = () => onDoneRef.current();
    return () => animation.cancel();
  }, [flight]);

  return (
    <div ref={ref} className="pointer-events-none fixed left-0 top-0 z-50 h-28 w-28 overflow-hidden rounded-[1.6rem] bg-emerald-950 shadow-2xl ring-4 ring-white" aria-hidden="true">
      {flight.image ? <img src={flight.image} alt="" className="h-full w-full object-cover" /> : null}
    </div>
  );
}
