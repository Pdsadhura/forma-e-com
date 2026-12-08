import { cn } from "@/lib/ui";

export function Container({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return <div id={id} className={cn("mx-auto w-full min-w-0 max-w-6xl px-4 sm:px-6", className)}>{children}</div>;
}
