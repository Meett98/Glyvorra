import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useSeo } from "../hooks/useSeo";
import { isSoldOut, newArrivals, products } from "../data/products";
import { imageUrl } from "../lib/utils";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";

const HERO_IMAGE = "/products/banners/Elegant Ivory Satin Drapery.webp";

const productGrid = "mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-5";

function SectionHead({ eyebrow, title, to, linkLabel, children }: { eyebrow: string; title: string; to?: string; linkLabel?: string; children?: ReactNode }) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-champagne pb-4">
      <div>
        <p className="eyebrow mb-2">{eyebrow}</p>
        <h2 className="text-3xl leading-tight sm:text-4xl">{title}</h2>
        {children && <p className="mt-2 max-w-xl text-sm text-muted">{children}</p>}
      </div>
      {to && (
        <Link to={to} className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:text-gold">
          {linkLabel} <ArrowRight size={14} />
        </Link>
      )}
    </Reveal>
  );
}

export default function Collections() {
  useSeo("Collections", "Explore GLYVORRA collections – gold plated, anti-tarnish rings, earrings, necklaces, bracelets and bangles & kadas.");

  const arrivals = newArrivals().filter((p) => !isSoldOut(p)).slice(0, 5);
  const bestsellers = products.filter((p) => p.bestseller && !isSoldOut(p)).slice(0, 5);
  const soldOut = products.filter(isSoldOut);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-sand">
        <div aria-hidden="true" className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${imageUrl(HERO_IMAGE, 1600)}")` }} />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ivory/40 to-transparent" />
        <div className="container-x relative py-16 sm:py-24">
          <Reveal className="max-w-lg">
            <p className="eyebrow mb-4">The collections</p>
            <h1 className="text-5xl leading-[1.02] sm:text-6xl">
              Curated <em className="text-gold">for You</em>
            </h1>
            <p className="mt-4 text-muted">Discover jewellery that makes every moment special.</p>
          </Reveal>
        </div>
      </section>

      {arrivals.length > 0 && (
        <section className="container-x pt-16">
          <SectionHead eyebrow="Just in" title="New Arrivals" to="/shop?filter=new" linkLabel="View all">Fresh from the GLYVORRA studio.</SectionHead>
          <div className={productGrid}>
            {arrivals.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.06} className="h-full"><ProductCard product={p} /></Reveal>
            ))}
          </div>
        </section>
      )}

      {bestsellers.length > 0 && (
        <section className="mt-16 bg-sand py-14">
          <div className="container-x">
            <SectionHead eyebrow="Most loved" title="Bestsellers" to="/shop" linkLabel="Shop all">Our customers' favourite pieces.</SectionHead>
            <div className={productGrid}>
              {bestsellers.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.06} className="h-full"><ProductCard product={p} /></Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-x pt-14">
        <Reveal className="flex flex-col items-start justify-between gap-5 border border-champagne bg-champagne/30 p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="eyebrow mb-2">The full collection</p>
            <h2 className="text-2xl sm:text-3xl">Looking for something specific?</h2>
            <p className="mt-1 text-sm text-muted">Search, sort and filter every GLYVORRA piece in the shop.</p>
          </div>
          <Link to="/shop" className="btn-gold shrink-0">Shop All <ArrowRight size={16} /></Link>
        </Reveal>
      </section>

      {soldOut.length > 0 && (
        <section className="container-x py-16">
          <SectionHead eyebrow="Currently unavailable" title="Sold Out">These pieces have found their homes. Explore them while we plan the next drop.</SectionHead>
          <div className={productGrid}>
            {soldOut.map((p, i) => (
              <Reveal key={p.id} delay={(i % 5) * 0.06} className="h-full"><ProductCard product={p} /></Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
