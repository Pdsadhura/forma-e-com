import type { Metadata } from "next";
import "./globals.css";
import { sans } from "@/lib/fonts";
import { SITE_URL, STORE_NAME } from "@/lib/types";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${STORE_NAME} · Small objects for a calmer day`, template: `%s · ${STORE_NAME}` },
  description: "Stylish gadgets, desk models, and everyday pieces for a calmer shelf. Pay in INR with Razorpay and get delivery across India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sans.className} bg-stone-50 text-stone-900 antialiased`}>{children}</body>
    </html>
  );
}
