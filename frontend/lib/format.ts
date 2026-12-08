export function formatInr(value: string | number) {
  const amount = typeof value === "string" ? Number(value) : value;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

/** e.g. 26 November 12:03 am 2026 in Asia/Kolkata */
export function formatIstDateTime(value: string | Date) {
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return "—";
  const parts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  const day = get("day");
  const month = get("month");
  const year = get("year");
  const hour = get("hour");
  const minute = get("minute");
  const dayPeriod = get("dayPeriod").toLowerCase();
  return `${day} ${month} ${hour}:${minute} ${dayPeriod} ${year}`;
}

export function estimateTotal(
  items: Array<{ price: string; quantity: number; slug?: string }>,
  settings?: { shippingFee: string; freeShippingThreshold: string } | null,
) {
  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const threshold = Number(settings?.freeShippingThreshold ?? 999);
  const fee = Number(settings?.shippingFee ?? 79);
  const testOnly = items.length > 0 && items.every((item) => item.slug === "payment-test-1");
  const shipping = testOnly || subtotal === 0 || subtotal >= threshold ? 0 : fee;
  return { subtotal, shipping, total: subtotal + shipping, threshold, testOnly };
}
