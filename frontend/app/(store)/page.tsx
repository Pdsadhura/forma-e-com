import { Suspense } from "react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { ProductCard } from "@/components/ProductCard";
import { HomeSkeleton } from "@/components/Skeleton";
import { serif } from "@/lib/fonts";
import { serverGet } from "@/lib/api";
import { cn } from "@/lib/ui";
import type { Category, Product } from "@/lib/types";

const reviews = [
  {
    name: "Neha Shah",
    city: "Surat",
    stars: 5,
    product: "Kapoor dani",
    when: "12 Nov",
    quote: "Kept it on the puja shelf. The light is soft and it does not leave ash on the table. Reached Surat in two days.",
  },
  {
    name: "Vikram Iyer",
    city: "Chennai",
    stars: 4,
    product: "Phone stand",
    when: "3 Nov",
    quote: "Does the job for night calls. The base is heavier than it looks, so it does not slide. The colour is a bit darker than the photo.",
  },
  {
    name: "Pooja Nair",
    city: "Kochi",
    stars: 5,
    product: "Night lamp",
    when: "21 Oct",
    quote: "Bought it for the bedroom corner. Warm light, small size, and the box arrived neat. My sister asked where I got it.",
  },
  {
    name: "Kabir Menon",
    city: "Indore",
    stars: 5,
    product: "Desk figure",
    when: "8 Nov",
    quote: "This is a small model, not a kids’ toy. It sits next to the lamp and the packing had no dents.",
  },
];

const lanes = [
  { title: "Stylish gadgets", body: "Small lights and desk pieces that look finished, not like spare parts." },
  { title: "Desk models", body: "Figures and miniatures sized for a shelf, next to the lamp." },
  { title: "Easier days", body: "Stands, clips, and everyday tools that fix one small annoyance." },
];

export default function HomePage() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  const [featured, categories] = await Promise.all([
    serverGet<{ data: Product[] }>("/api/products?featured=true&pageSize=8"),
    serverGet<{ data: Category[] }>("/api/products/categories"),
  ]);
  const products = featured?.data || [];
  const onSale = products.some((product) => product.salePrice && Number(product.salePrice) < Number(product.price));

  return (
    <>
      <div className="bg-emerald-950 px-4 py-2 text-center text-xs text-emerald-50">
        <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300 motion-safe:animate-blink" aria-hidden="true" />
            Offer
          </span>
          <span>Free shipping on orders over ₹999.</span>
          {onSale ? <span className="text-emerald-200">Featured pieces are on sale.</span> : <span className="text-emerald-200">₹79 shipping below that.</span>}
        </p>
      </div>

      <section className="relative isolate min-h-[34rem] overflow-hidden bg-stone-950 text-stone-50 sm:min-h-[38rem]">
        <img
          src="/home-banner.jpg"
          alt="A quiet living room with a wood sideboard, plants, and warm wall lights"
          className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/45 via-55% to-stone-950/15 sm:bg-gradient-to-r sm:from-stone-950 sm:from-10% sm:via-stone-950/55 sm:via-38% sm:to-transparent sm:to-72%" aria-hidden="true" />
        <Container className="relative flex min-h-[34rem] flex-col justify-end py-10 sm:min-h-[38rem] sm:justify-center sm:py-16">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-amber-200 sm:tracking-[0.22em]">Forma · Small objects</p>
          <h1 className={`${serif.className} mt-3 max-w-xl text-4xl leading-[1.05] text-stone-50 sm:text-6xl`}>A calmer shelf. An easier day.</h1>
          <p className="mt-4 max-w-md text-base leading-7 text-stone-200">
            Lamps, textiles, and everyday pieces chosen to sit together. Pay securely with Razorpay. We deliver across India.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <Link href="/products" className="inline-flex w-full items-center justify-center rounded-full bg-amber-100 px-5 py-3 text-sm font-medium text-stone-950 hover:bg-white sm:w-auto">
              Shop the collection
            </Link>
            <Link href="#featured" className="inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-stone-50 backdrop-blur hover:bg-white/20 sm:w-auto">
              Featured pieces
            </Link>
          </div>
        </Container>
        <div className="absolute bottom-8 right-6 hidden max-w-xs rounded-3xl border border-white/15 bg-stone-950/45 p-5 backdrop-blur-md lg:right-10 lg:block">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-amber-200">Evening light</p>
          <p className={`${serif.className} mt-2 text-2xl leading-tight text-stone-50`}>A room that feels finished.</p>
          <p className="mt-2 text-sm leading-6 text-stone-300">Small objects, warm light, and nothing that has to shout.</p>
        </div>
      </section>

      <Container className="pb-2">
        <div className="grid gap-3 rounded-3xl bg-white p-4 sm:grid-cols-3 sm:p-5">
          {lanes.map((lane) => (
            <div key={lane.title} className="min-w-0 rounded-2xl bg-stone-50 px-4 py-4">
              <h2 className="text-sm font-medium text-stone-950">{lane.title}</h2>
              <p className="mt-1 text-sm leading-6 text-stone-600">{lane.body}</p>
            </div>
          ))}
        </div>
      </Container>

      <Container className="pb-4 pt-6">
        <div className="flex w-full gap-2 overflow-x-auto pb-2">
          {(categories?.data || []).map((category) => (
            <Link key={category.name} href={`/products?category=${encodeURIComponent(category.name)}`} className="shrink-0 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm">
              {category.name}
            </Link>
          ))}
        </div>
      </Container>

      <Container id="featured" className="scroll-mt-24 py-8">
        <div className="mb-6 flex items-end justify-between gap-3">
          <h2 className={`${serif.className} text-3xl`}>Featured</h2>
          <Link href="/products" className="shrink-0 text-sm text-stone-600">All products</Link>
        </div>
        {products.length ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-6 lg:grid-cols-3">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <p className="rounded-3xl border border-dashed border-stone-300 px-6 py-10 text-sm text-stone-600">
            The catalogue could not be loaded. Start the API and confirm NEXT_PUBLIC_API_URL points at it.
          </p>
        )}
      </Container>

      <Container className="py-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <h2 className={`${serif.className} text-3xl`}>Shopper notes</h2>
            <p className="mt-2 text-sm text-stone-600">Short notes on the kinds of objects this shelf is for.</p>
          </div>
          <p className="inline-flex items-center gap-2 text-sm font-medium text-stone-950">
            <Stars value={5} />
            4.8 on these notes
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reviews.map((review) => (
            <article key={review.name} className="min-w-0 rounded-3xl bg-white p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-medium text-emerald-950">
                  {review.name.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-stone-950">{review.name}</p>
                  <p className="text-xs text-stone-500">{review.city} · {review.when}</p>
                </div>
                <Stars value={review.stars} />
              </div>
              <p className="mt-4 break-words text-sm leading-6 text-stone-700">{review.quote}</p>
              <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-stone-500">{review.product}</p>
            </article>
          ))}
        </div>
      </Container>

      <Container className="grid gap-4 py-8 sm:grid-cols-3">
        {[
          {
            title: "Choose",
            body: "Open a product, set a quantity, and buy it now or add it to the cart.",
            icon: (
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
                <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.75" />
                <path d="m8.5 12.2 2.4 2.4 4.6-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ),
          },
          {
            title: "Pay",
            body: "Razorpay Checkout handles UPI, cards, and netbanking. We never see your card.",
            icon: (
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
                <rect x="3" y="6" width="18" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.75" />
                <path d="M3 10h18M7 15h4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            ),
          },
          {
            title: "Deliver",
            body: "We ship across India. Orders over ₹999 ship free.",
            icon: (
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
                <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
                <circle cx="7" cy="18.5" r="1.4" fill="none" stroke="currentColor" strokeWidth="1.75" />
                <circle cx="17" cy="18.5" r="1.4" fill="none" stroke="currentColor" strokeWidth="1.75" />
              </svg>
            ),
          },
        ].map((step) => (
          <div key={step.title} className="rounded-3xl bg-white p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-950">
              {step.icon}
            </div>
            <h3 className="mt-4 font-medium">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">{step.body}</p>
          </div>
        ))}
      </Container>
    </>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex shrink-0 gap-0.5" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} viewBox="0 0 20 20" className={cn("h-3.5 w-3.5", index < value ? "fill-amber-500" : "fill-stone-200")} aria-hidden="true">
          <path d="m10 1.8 2.2 4.6 5 .7-3.6 3.5.9 5.1L10 13.3 5.5 15.7l.9-5.1L2.8 7.1l5-.7z" />
        </svg>
      ))}
    </span>
  );
}
