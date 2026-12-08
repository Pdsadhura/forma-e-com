import { meeshoListingUrl } from "@/lib/meesho";

export function MeeshoLink({
  label,
  meeshoUrl,
  meeshoProductId,
  pid,
  className = "text-emerald-900 underline-offset-2 hover:underline",
}: {
  label: string;
  meeshoUrl?: string | null;
  meeshoProductId?: string | null;
  pid?: string | null;
  className?: string;
}) {
  const href = meeshoListingUrl({ meeshoUrl, meeshoProductId, pid });
  if (!href || !label) return <span>—</span>;
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className} title="Open on Meesho">
      {label}
    </a>
  );
}
