export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export const buttonClass =
  "inline-flex items-center justify-center rounded-full bg-emerald-950 px-5 py-3 text-sm font-medium text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50";

export const buttonSecondaryClass =
  "inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-stone-900 hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50";

const inputBase =
  "w-full rounded-xl border px-3 py-3 text-base text-stone-900 outline-none placeholder:text-stone-400 focus:ring-2";

export const inputClass = cn(inputBase, "border-stone-300 bg-white ring-emerald-800");

export function fieldClass(invalid: boolean, extra?: string) {
  return cn(
    inputBase,
    invalid ? "border-rose-400 bg-rose-50 ring-2 ring-rose-200 focus:ring-rose-500" : "border-stone-300 bg-white ring-emerald-800",
    extra,
  );
}

export const labelClass = "mb-1.5 block text-sm font-medium text-stone-800";

export const cardClass = "rounded-3xl border border-stone-200 bg-white";

/** Blue underlined link – use for any text that navigates somewhere */
export const adminLinkClass = "text-blue-700 underline underline-offset-2 hover:text-blue-900";

/** Table wrapper – horizontal scroll on small screens, white card */
export const adminTableClass = "mt-4 w-full overflow-x-auto rounded-3xl bg-white";

/** Shared th/td padding for admin tables */
export const thClass = "px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-stone-500";
export const tdClass = "px-5 py-3.5 text-sm text-stone-800 align-top";
