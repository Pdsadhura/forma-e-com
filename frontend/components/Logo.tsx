import { STORE_NAME } from "@/lib/types";
import { cn } from "@/lib/ui";

export function Logo({ className, titled = false }: { className?: string; titled?: boolean }) {
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-2.5", className)}>
      <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="36" height="36" rx="12" className="fill-emerald-950" />
        <path d="M9 24.5h18" fill="none" stroke="white" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="13.5" cy="16" r="3.1" fill="none" stroke="white" strokeWidth="1.7" />
        <path d="M20.2 13.2h6.2v6.2h-6.2z" fill="none" stroke="white" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
      {titled ? (
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-lg font-semibold tracking-tight text-stone-950">{STORE_NAME}</span>
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.16em] text-stone-500 xl:block">Small objects</span>
        </span>
      ) : (
        <span className="sr-only">{STORE_NAME}</span>
      )}
    </span>
  );
}
