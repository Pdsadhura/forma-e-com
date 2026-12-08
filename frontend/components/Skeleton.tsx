import { Container } from "./Container";
import { cn } from "@/lib/ui";

export function Bone({ className }: { className?: string }) {
  return <span className={cn("block animate-pulse rounded-2xl bg-stone-200", className)} />;
}

function Frame({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className} role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <Frame label="Loading the shop">
      <Bone className="h-8 rounded-none" />
      <Bone className="h-[34rem] rounded-none sm:h-[38rem]" />
      <Container className="mt-6">
        <div className="grid gap-3 rounded-3xl bg-white p-4 sm:grid-cols-3 sm:p-5">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="rounded-2xl bg-stone-50 px-4 py-4">
              <Bone className="h-4 w-28" />
              <Bone className="mt-3 h-3 w-full" />
              <Bone className="mt-2 h-3 w-4/5" />
            </div>
          ))}
        </div>
      </Container>
      <Container className="pb-4 pt-6">
        <div className="flex gap-2">
          {Array.from({ length: 5 }, (_, index) => <Bone key={index} className="h-9 w-24 rounded-full" />)}
        </div>
      </Container>
      <Container className="py-8">
        <Bone className="h-9 w-36" />
        <ProductGrid className="mt-6" />
      </Container>
    </Frame>
  );
}

export function ProductGridSkeleton() {
  return (
    <Frame label="Loading products">
      <Container className="py-10">
        <Bone className="h-4 w-16" />
        <Bone className="mt-4 h-10 w-56" />
        <Bone className="mt-6 h-12 w-full rounded-full" />
        <ProductGrid className="mt-8" />
      </Container>
    </Frame>
  );
}

function ProductGrid({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-6 lg:grid-cols-3", className)}>
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index}>
          <Bone className="aspect-square rounded-2xl sm:aspect-[4/5] sm:rounded-3xl" />
          <Bone className="mt-3 h-4 w-4/5" />
          <Bone className="mt-2 h-3 w-1/3" />
          <Bone className="mt-2 h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <Frame label="Loading product">
      <Container className="py-8 lg:py-12">
        <Bone className="h-4 w-16" />
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <Bone className="aspect-square rounded-3xl" />
          <div>
            <Bone className="h-3 w-24" />
            <Bone className="mt-4 h-10 w-4/5" />
            <Bone className="mt-4 h-6 w-28" />
            <Bone className="mt-6 h-4 w-full" />
            <Bone className="mt-2 h-4 w-full" />
            <Bone className="mt-2 h-4 w-3/4" />
            <Bone className="mt-8 h-12 w-40 rounded-full" />
            <div className="mt-6 flex gap-3">
              <Bone className="h-12 w-32 rounded-full" />
              <Bone className="h-12 w-36 rounded-full" />
            </div>
          </div>
        </div>
      </Container>
    </Frame>
  );
}

export function CartSkeleton() {
  return (
    <Frame label="Loading your cart">
      <Container className="py-8">
        <Bone className="h-4 w-16" />
        <Bone className="mt-4 h-9 w-40" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {Array.from({ length: 2 }, (_, index) => (
              <div key={index} className="flex gap-3 rounded-3xl bg-white p-3 sm:gap-4 sm:p-4">
                <Bone className="h-24 w-20 shrink-0 rounded-2xl" />
                <div className="min-w-0 flex-1">
                  <Bone className="h-4 w-3/5" />
                  <Bone className="mt-3 h-3 w-20" />
                  <Bone className="mt-4 h-8 w-28 rounded-full" />
                </div>
              </div>
            ))}
          </div>
          <div className="h-fit rounded-3xl bg-white p-5">
            <Bone className="h-5 w-24" />
            <Bone className="mt-4 h-4 w-full" />
            <Bone className="mt-3 h-4 w-full" />
            <Bone className="mt-3 h-4 w-full" />
            <Bone className="mt-6 h-12 w-full rounded-full" />
          </div>
        </div>
      </Container>
    </Frame>
  );
}

export function CheckoutSkeleton() {
  return (
    <Frame label="Loading checkout">
      <Container className="py-8">
        <Bone className="h-4 w-16" />
        <div className="mt-4 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Bone className="h-9 w-56" />
            <Bone className="mt-3 h-4 w-80 max-w-full" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 8 }, (_, index) => <Bone key={index} className="h-14 rounded-xl" />)}
            </div>
            <Bone className="mt-6 h-12 w-40 rounded-full" />
          </div>
          <div className="h-fit rounded-3xl bg-white p-5">
            <Bone className="h-5 w-32" />
            <Bone className="mt-4 h-4 w-full" />
            <Bone className="mt-3 h-4 w-full" />
            <Bone className="mt-4 h-4 w-full" />
          </div>
        </div>
      </Container>
    </Frame>
  );
}

export function PaymentSkeleton() {
  return (
    <Frame label="Loading order">
      <Container>
        <div className="mx-auto max-w-xl py-8 text-center sm:py-14">
          <Bone className="mx-auto h-28 w-28 rounded-full" />
          <Bone className="mx-auto mt-8 h-3 w-28" />
          <Bone className="mx-auto mt-4 h-10 w-64 max-w-full" />
          <div className="mx-auto mt-6 max-w-lg rounded-3xl bg-white p-5 text-left">
            <Bone className="h-4 w-32" />
            <Bone className="mt-4 h-4 w-full" />
            <Bone className="mt-2 h-4 w-4/5" />
            <Bone className="mt-4 h-4 w-full" />
            <Bone className="mt-2 h-4 w-2/3" />
          </div>
        </div>
      </Container>
    </Frame>
  );
}

export function OrderCardSkeleton() {
  return (
    <Frame label="Checking the payment">
      <div className="mx-auto max-w-lg rounded-3xl bg-white p-5 text-left">
        <Bone className="h-4 w-32" />
        <Bone className="mt-4 h-4 w-full" />
        <Bone className="mt-2 h-4 w-4/5" />
        <Bone className="mt-4 h-4 w-full" />
        <Bone className="mt-2 h-4 w-1/2" />
      </div>
    </Frame>
  );
}

export function AdminShellSkeleton() {
  return (
    <Frame label="Checking admin session" className="flex min-h-screen flex-col bg-stone-100">
      <div className="border-b border-stone-200 bg-stone-50 px-4 py-3 sm:px-6">
        <div className="flex w-full items-center justify-between gap-3">
          <Bone className="h-9 w-36" />
          <Bone className="h-9 w-24 rounded-full" />
        </div>
      </div>
      <div className="flex w-full flex-1 gap-4 px-4 py-4 sm:gap-6 sm:px-6 sm:py-5">
        <div className="hidden w-52 shrink-0 lg:block">
          <div className="space-y-2 rounded-2xl border border-stone-200 bg-white p-2">
            {Array.from({ length: 6 }, (_, index) => (
              <Bone key={index} className="h-10 w-full rounded-xl bg-stone-100" />
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <AdminOverviewSkeleton />
        </div>
      </div>
    </Frame>
  );
}

export function AdminOverviewSkeleton() {
  return (
    <Frame label="Loading summary">
      <Bone className="h-8 w-36" />
      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {Array.from({ length: 5 }, (_, index) => (
          <div key={index} className="rounded-3xl bg-white p-4">
            <Bone className="h-3 w-20" />
            <Bone className="mt-3 h-8 w-16" />
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function AdminTableSkeleton({ columns = 5, rows = 6 }: { columns?: number; rows?: number }) {
  return (
    <Frame label="Loading records" className="mt-4 overflow-x-auto rounded-3xl bg-white">
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className="flex gap-3 border-t border-stone-100 px-4 py-4 first:border-t-0">
          {Array.from({ length: columns }, (_, column) => <Bone key={column} className="h-4 flex-1" />)}
        </div>
      ))}
    </Frame>
  );
}

export function AdminOrderSkeleton() {
  return (
    <Frame label="Loading order" className="space-y-4">
      <Bone className="h-4 w-24" />
      <Bone className="h-8 w-48" />
      <div className="grid gap-4 lg:grid-cols-2">
        {Array.from({ length: 2 }, (_, index) => (
          <div key={index} className="rounded-3xl bg-white p-5">
            <Bone className="h-5 w-28" />
            <Bone className="mt-4 h-4 w-full" />
            <Bone className="mt-2 h-4 w-4/5" />
            <Bone className="mt-2 h-4 w-2/3" />
          </div>
        ))}
      </div>
      <div className="rounded-3xl bg-white p-5">
        <Bone className="h-5 w-40" />
        <Bone className="mt-4 h-4 w-full" />
        <Bone className="mt-2 h-4 w-3/4" />
      </div>
    </Frame>
  );
}

export function AdminCustomerSkeleton() {
  return (
    <Frame label="Loading customer">
      <Bone className="h-4 w-28" />
      <Bone className="mt-3 h-8 w-48" />
      <Bone className="mt-2 h-4 w-64" />
      <div className="mt-4 space-y-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="rounded-3xl bg-white p-4">
            <Bone className="h-4 w-40" />
            <Bone className="mt-3 h-3 w-56" />
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function AdminAnalyticsSkeleton() {
  return (
    <Frame label="Loading analytics">
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {Array.from({ length: 2 }, (_, index) => (
          <div key={index} className="rounded-3xl bg-white p-4">
            <Bone className="h-3 w-24" />
            <Bone className="mt-3 h-8 w-20" />
          </div>
        ))}
      </div>
      {Array.from({ length: 2 }, (_, index) => (
        <div key={index} className="mt-4 rounded-3xl bg-white p-5">
          <Bone className="h-5 w-36" />
          <Bone className="mt-4 h-3 w-full" />
          <Bone className="mt-3 h-3 w-full" />
          <Bone className="mt-3 h-3 w-4/5" />
        </div>
      ))}
    </Frame>
  );
}

export function FormSkeleton() {
  return (
    <Frame label="Loading product">
      <div className="space-y-4 rounded-3xl bg-white p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Bone className="h-14 rounded-xl" />
          <Bone className="h-14 rounded-xl" />
          <Bone className="h-36 rounded-xl sm:col-span-2" />
          <Bone className="h-28 rounded-xl sm:col-span-2" />
          {Array.from({ length: 4 }, (_, index) => <Bone key={index} className="h-14 rounded-xl" />)}
        </div>
        <Bone className="h-12 w-32 rounded-full" />
      </div>
    </Frame>
  );
}
