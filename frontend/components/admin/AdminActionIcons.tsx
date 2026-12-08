import Link from "next/link";
import { cn } from "@/lib/ui";

const iconBtn =
  "inline-flex h-9 w-9 items-center justify-center rounded-full border bg-white transition-colors";

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="12" cy="12" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path d="M4 20h4.5L19 9.5 14.5 5 4 15.5V20z" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M12.5 7.5 16.5 11.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path d="M5 7h14M10 7V5h4v2M8 7l1 12h6l1-12" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ViewAction({ onClick, label = "View" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      className={cn(iconBtn, "border-blue-200 text-blue-600 hover:bg-blue-50 hover:text-blue-800")}
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      <EyeIcon />
    </button>
  );
}

export function EditAction({ href, label = "Edit" }: { href: string; label?: string }) {
  return (
    <Link
      href={href}
      className={cn(iconBtn, "border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-900")}
      aria-label={label}
      title={label}
    >
      <PencilIcon />
    </Link>
  );
}

export function DeleteAction({ onClick, label = "Delete" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      className={cn(iconBtn, "border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-800")}
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      <TrashIcon />
    </button>
  );
}

export function ActionGroup({ children }: { children: React.ReactNode }) {
  return <div className="inline-flex items-center gap-1.5">{children}</div>;
}
