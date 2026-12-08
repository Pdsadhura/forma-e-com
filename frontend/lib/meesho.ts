/** Best Meesho listing URL from saved fields. Prefer the stored link, then /p/ id, then PID. */
export function meeshoListingUrl(input: {
  meeshoUrl?: string | null;
  meeshoProductId?: string | null;
  pid?: string | null;
}) {
  const saved = input.meeshoUrl?.trim();
  if (saved) return saved;

  const meeshoId = input.meeshoProductId?.trim();
  if (meeshoId) return `https://www.meesho.com/s/p/${encodeURIComponent(meeshoId)}`;

  const pid = input.pid?.trim();
  if (pid) return `https://www.meesho.com/s/p/${encodeURIComponent(pid)}`;

  return null;
}
