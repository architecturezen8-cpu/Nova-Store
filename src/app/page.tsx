import Image from "next/image";
import Link from "next/link";
import { db } from "@/db";
import { collections, products } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";
import { ProductCard } from "@/components/product/product-card";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/animated-section";

export const dynamic = "force-dynamic";

const PRESS = ["VOGUE", "GQ", "ESQUIRE", "MONOCLE", "Mr PORTER", "KINFOLK"];

const TESTIMONIALS = [
  {
    quote: "The quality is extraordinary. My Nova coat has become the most complimented piece I own — it feels like an heirloom.",
    author: "Eleanor V.",
    location: "London, UK",
  },
  {
    quote: "Impeccable craftsmanship and a fit that just works. This is what modern luxury should feel like.",
    author: "Marcus T.",
    location: "New York, USA",
  },
  {
    quote: "I've worn Nova pieces across three continents this year. They travel beautifully and never look out of place.",
    author: "Yuki S.",
    location: "Tokyo, JP",
  },
];

export default async function HomePage() {
  const featuredCollections = await db
    .select()
    .from(collections)
    .where(eq(collections.featured, true))
    .orderBy(collections.sortOrder);

  const featuredProducts = await db
    .select()
    .from(products)
    .orderBy(desc(products.badge), desc(products.createdAt))
    .limit(4);

  const productCount = await db.select({ c: sql`count(*)` }).from(products);

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative h-[92vh] min-h-[620px] w-full overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/hero.jpg"
            alt="Nova — the global edit"
            fill
            priority
            className="animate-kenburns object-cover object-center"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/20" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-center px-6 lg:px-10">
          <AnimatedSection>
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-gold/60" />
              <p className="text-[11px] uppercase tracking-luxe text-paper/80">
                Nova Atelier · Est. 2019
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="mt-6 max-w-3xl font-serif text-[clamp(2.8rem,8vw,6.5rem)] font-light leading-[0.95] text-paper text-luxe-shadow text-balance">
              Designed for<br />every city you<br /><span className="italic text-gradient-gold">call home.</span>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="mt-7 max-w-md text-base leading-relaxed text-paper/80">
              Curated clothing and shoes crafted with timeless silhouettes,
              premium materials, and a point of view that travels.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/shop"
                className="group flex items-center gap-3 rounded-full bg-paper px-8 py-4 text-xs font-medium uppercase tracking-wide-2 text-ink transition-all duration-500 hover:bg-ink hover:text-paper"
              >
                Shop the collection
                <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </Link>
              <Link
                href="/shop?collection=featured"
                className="rounded-full border border-paper/30 bg-white/5 px-8 py-4 text-xs font-medium uppercase tracking-wide-2 text-paper backdrop-blur-sm transition-all duration-500 hover:border-paper/60 hover:bg-white/10"
              >
                New arrivals
              </Link>
            </div>
          </AnimatedSection>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
          <span className="text-[10px] uppercase tracking-luxe text-paper/50">Scroll</span>
          <div className="h-12 w-px overflow-hidden bg-paper/20">
            <div className="line-grow h-full w-full bg-gold/70" />
          </div>
        </div>
      </section>

      {/* ===== PRESS MARQUEE ===== */}
      <section className="border-y border-ink/8 bg-ink py-7">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <p className="mb-5 text-center text-[10px] uppercase tracking-luxe text-paper/30">
            As featured in
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 lg:gap-x-16">
            {PRESS.map((m) => (
              <span key={m} className="font-serif text-xl tracking-wide text-paper/40 transition-colors hover:text-paper/70 lg:text-2xl">
                {m}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED COLLECTIONS (Editorial) ===== */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-32">
        <AnimatedSection>
          <div className="mb-14 text-center">
            <p className="text-[11px] uppercase tracking-luxe text-bronze">Explore</p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight text-ink text-balance">
              The collections
            </h2>
            <div className="mx-auto mt-6 h-px w-16 bg-bronze/40" />
          </div>
        </AnimatedSection>

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCollections.slice(0, 3).map((collection, idx) => (
            <StaggerItem key={collection.id}>
              <Link
                href={`/shop?collection=${collection.slug}`}
                className={`group relative flex flex-col justify-end overflow-hidden rounded-2xl bg-cream ${idx === 0 ? "aspect-[4/5] lg:row-span-2 lg:h-full" : "aspect-[4/3]"}`}
              >
                {collection.image ? (
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                <div className="relative z-10 p-7 text-paper">
                  <p className="text-[10px] uppercase tracking-luxe text-paper/50">
                    {idx === 0 ? "Signature edit" : "Collection"}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-light lg:text-3xl">{collection.name}</h3>
                  {collection.description && (
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-paper/65">
                      {collection.description}
                    </p>
                  )}
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-wide-2 text-paper/90 transition-all duration-500 group-hover:gap-4">
                    Discover
                    <span>→</span>
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="bg-cream">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <AnimatedSection>
            <div className="mb-14 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-luxe text-bronze">Staff picks</p>
                <h2 className="mt-4 font-serif text-[clamp(2rem,4vw,3.5rem)] font-light text-ink">
                  Featured pieces
                </h2>
              </div>
              <Link
                href="/shop"
                className="hidden items-center gap-2 text-xs uppercase tracking-wide-2 text-ink/70 transition-colors hover:text-ink sm:flex"
              >
                View all
                <span>→</span>
              </Link>
            </div>
          </AnimatedSection>

          <StaggerContainer className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ===== FULL-BLEED EDITORIAL BANNER ===== */}
      <section className="relative flex min-h-[70vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/editorial-banner.jpg"
            alt="Nova — crafted to last"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-ink/50" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
          <AnimatedSection>
            <div className="max-w-xl">
              <p className="text-[11px] uppercase tracking-luxe text-gold">The Nova philosophy</p>
              <h2 className="mt-5 font-serif text-[clamp(2rem,5vw,4rem)] font-light leading-[1.05] text-paper text-luxe-shadow text-balance">
                Made to last.<br />Designed to be<br /><span className="italic text-gradient-gold">lived in.</span>
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-paper/75">
                We partner with workshops that have spent generations perfecting their
                craft — from mills in Italy to ateliers in Japan. The result: pieces
                that earn their place, season after season.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-paper/30 px-8 py-4 text-xs font-medium uppercase tracking-wide-2 text-paper backdrop-blur-sm transition-all duration-500 hover:bg-paper hover:text-ink"
              >
                Our story
                <span>→</span>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== BRAND STORY ===== */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <AnimatedSection>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream">
                <Image
                  src="/images/nova-edit.jpg"
                  alt="The Nova atelier"
                  fill
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -right-4 rounded-2xl border border-ink/10 bg-paper px-7 py-5 shadow-xl lg:-right-8">
                <p className="font-serif text-4xl font-light text-ink">{Number(productCount[0]?.c ?? 25)}+</p>
                <p className="mt-1 text-[11px] uppercase tracking-wide-2 text-stone-500">Curated pieces</p>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <p className="text-[11px] uppercase tracking-luxe text-bronze">The Nova edit</p>
            <h2 className="mt-5 font-serif text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight text-ink text-balance">
              Fewer, better<br />pieces.
            </h2>
            <div className="mt-6 space-y-5 leading-relaxed text-stone-600">
              <p>
                We believe a wardrobe should be intentional. Every Nova piece is
                designed to be versatile, durable, and quietly luxurious — the
                kind of item you reach for again and again.
              </p>
              <p>
                Our materials are sourced from responsible mills across Italy,
                Japan and Portugal, then cut and sewn in small-batch ateliers
                with a reverence for the craft.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <Link
                href="/about"
                className="group flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-xs font-medium uppercase tracking-wide-2 text-paper transition-colors hover:bg-bronze"
              >
                Read our story
                <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="border-y border-ink/8 bg-cream">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <AnimatedSection>
            <div className="mb-14 text-center">
              <p className="text-[11px] uppercase tracking-luxe text-bronze">What our clients say</p>
              <h2 className="mt-4 font-serif text-[clamp(2rem,4vw,3.5rem)] font-light text-ink">
                Loved worldwide
              </h2>
            </div>
          </AnimatedSection>
          <StaggerContainer className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <StaggerItem key={t.author}>
                <div className="flex h-full flex-col rounded-2xl border border-ink/8 bg-paper p-8">
                  <div className="mb-4 flex gap-0.5 text-gold">
                    {"★★★★★".split("").map((s, i) => (
                      <span key={i}>{s}</span>
                    ))}
                  </div>
                  <p className="flex-1 font-serif text-lg font-light leading-relaxed text-ink/80">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 border-t border-ink/8 pt-4">
                    <p className="font-medium text-ink">{t.author}</p>
                    <p className="text-xs text-stone-500">{t.location}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <StaggerContainer className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {[
            { title: "Worldwide shipping", body: "Complimentary on orders over $200.", icon: "✦" },
            { title: "30-day returns", body: "Changed your mind? Send it back, on us.", icon: "↻" },
            { title: "Handcrafted", body: "Made by ateliers in Italy, Japan & Portugal.", icon: "◈" },
            { title: "Carbon-neutral", body: "Every shipment offset, always.", icon: "❧" },
          ].map((v) => (
            <StaggerItem key={v.title} className="flex flex-col items-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-bronze/20 text-2xl text-bronze">
                {v.icon}
              </span>
              <h3 className="mt-4 font-serif text-lg text-ink">{v.title}</h3>
              <p className="mt-1.5 max-w-[200px] text-sm leading-relaxed text-stone-500">{v.body}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="relative overflow-hidden bg-ink py-28 text-paper">
        {/* Decorative gradient orbs */}
        <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-bronze/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
        <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
          <AnimatedSection>
            <p className="text-[11px] uppercase tracking-luxe text-gold">Newsletter</p>
            <h2 className="mt-5 font-serif text-[clamp(2rem,5vw,4rem)] font-light leading-tight text-balance">
              Join the inner circle
            </h2>
            <p className="mx-auto mt-5 max-w-md leading-relaxed text-paper/60">
              Be the first to receive new collections, private sales, and stories
              from the atelier. Enjoy 10% off your first order.
            </p>
            <form className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-full border border-paper/20 bg-white/5 px-6 py-4 text-sm text-paper placeholder:text-paper/40 focus:border-gold/50 focus:outline-none"
              />
              <button
                type="submit"
                className="group flex items-center justify-center gap-2 rounded-full bg-paper px-8 py-4 text-xs font-medium uppercase tracking-wide-2 text-ink transition-all duration-500 hover:scale-[1.03]"
              >
                Subscribe
                <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </button>
            </form>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
