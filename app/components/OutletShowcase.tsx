"use client";

import { useState, useEffect } from "react";
import Link from "@/app/components/LocalizedLink";
import { Phone, MessageSquare, Clock, ArrowRight } from "lucide-react";
import { OutletLocation } from "@/types";
import { useLocale } from "./LocaleProvider";
import { fill, place } from "./homeI18n";

const REAL_OUTLET_IMAGES = [
  "/images/optimized/pizza-platter.webp",
  "/images/optimized/crispy-fried-momos.webp",
  "/images/optimized/signature-cheese-burger.webp",
  "/images/optimized/cheesy-garlic-bread.webp",
  "/images/optimized/gravy-chilli-momos.webp",
  "/images/optimized/kurkure-crunchy-momos.webp",
  "/images/optimized/burger-platter.webp",
  "/images/optimized/peri-peri-fries.webp",
  "/images/optimized/real-pizza-board.webp",
];

function getRandomDistinctImages(count: number): string[] {
  const shuffled = [...REAL_OUTLET_IMAGES].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

interface OutletShowcaseProps {
  locations: OutletLocation[];
}

export default function OutletShowcase({ locations }: OutletShowcaseProps) {
  const { lang, t } = useLocale();
  const o = t.home.outlets;
  const name = (loc: OutletLocation) => loc.name.replace(loc.area, place(t, loc.area));
  const featured = locations.slice(0, 3);

  // Default to 3 distinct real images on initial render, shuffle uniquely on refresh/mount
  const [randomImages, setRandomImages] = useState<string[]>([
    REAL_OUTLET_IMAGES[0],
    REAL_OUTLET_IMAGES[1],
    REAL_OUTLET_IMAGES[2],
  ]);

  useEffect(() => {
    setRandomImages(getRandomDistinctImages(featured.length));
  }, [featured.length]);

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-sky-700">
              {o.badge}
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {o.title}
            </h2>
            <p className="mt-2 text-sm font-semibold text-slate-600 max-w-xl">
              {o.sub}
            </p>
          </div>

          <Link
            href="/locations"
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3.5 text-xs font-black text-white hover:bg-sky-500 transition shrink-0"
          >
            {o.exploreAll} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Location Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((loc, idx) => (
            <div
              key={loc.id}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
            >
              {/* Image Header */}
              <div className="relative h-56 w-full overflow-hidden bg-slate-900">
                <img loading="lazy" decoding="async"
                  src={randomImages[idx] || REAL_OUTLET_IMAGES[idx % REAL_OUTLET_IMAGES.length]}
                  alt={name(loc)}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-slate-900 backdrop-blur-sm">
                  <span>🍕</span> {place(t, loc.area)}, {place(t, loc.city)}
                </div>
                <div className="absolute bottom-4 right-4 rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-black uppercase text-white shadow-md">
                  {o.active}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <h3 className="text-xl font-black text-slate-900">{name(loc)}</h3>
                <p className="mt-2 text-xs font-medium text-slate-600 line-clamp-2 leading-relaxed">
                  {lang === "mr" ? fill(o.blurb, { area: place(t, loc.area), city: place(t, loc.city) }) : loc.shortDescription}
                </p>

                <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-700">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-amber-500 shrink-0" />
                    <span>{loc.hours[0]?.openingTime} - {loc.hours[0]?.closingTime}</span>
                  </div>
                  {loc.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-sky-500 shrink-0" />
                      <a href={`tel:${loc.phone}`} className="hover:underline">{loc.phone}</a>
                    </div>
                  )}
                </div>

                {/* CTAs */}
                <div className="mt-6 flex items-center gap-3">
                  <Link
                    href={`/locations/${loc.slug}`}
                    aria-label={`${name(loc)} - ${o.viewStore}`}
                    className="flex-1 text-center rounded-xl bg-sky-600 border border-yellow-400 py-3 text-xs font-extrabold text-white shadow-md shadow-sky-600/20 hover:bg-sky-700 transition"
                  >
                    {o.viewStore}
                  </Link>

                  <a
                    href={`https://wa.me/${loc.whatsapp.replace(/[^0-9]/g, "")}?text=Hi%20${encodeURIComponent(loc.name)},%20I'd%20like%20to%20order.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition shrink-0"
                    title={o.whatsappTitle}
                  >
                    <MessageSquare className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
