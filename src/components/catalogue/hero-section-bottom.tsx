
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  Truck,
  Wrench
} from "lucide-react";

import { Container } from "@/components/common/container";
import { buttonVariants } from "@/components/ui/button";

const catalogueHighlights = [
  { value: "114,425+", label: "Parts published", icon: Boxes },
  { value: "50+", label: "Markets served", icon: Truck },
  { value: "OEM", label: "Genuine supply", icon: BadgeCheck },
  { value: "B2B", label: "Wholesale focus", icon: Wrench }
];

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      <img
        src="/img/home/hero.webp"
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover object-[center_40%]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,10,25,0.98)_0%,rgba(2,10,25,0.88)_42%,rgba(2,10,25,0.3)_100%)]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(7,96,188,0.5),transparent_55%)]"
      />

      <Container className="grid gap-10 py-12 sm:py-16 lg:min-h-[500px] lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-14 lg:py-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-blue-100">
            <BadgeCheck className="size-4" />
            Bajrang Auto Parts · B2B catalogue
          </span>

          <h1 className="mt-5 max-w-2xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Find the right part for your business
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Browse parts by vehicle brand and model, or search by part number
            and name. Our team can also help source items not yet listed.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="https://wa.me/919718346347"
              className={buttonVariants()}
            >
              WhatsApp our team
              <ArrowRight className="size-4" />
            </a>

            <Link
              href="/contact"
              className={buttonVariants({ variant: "light" })}
            >
              Contact us
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        <div
          className="grid grid-cols-2 gap-3 sm:gap-4"
          aria-label="Catalogue highlights"
        >
          {catalogueHighlights.map(({ value, label, icon: StatIcon }) => (
            <div
              key={label}
              className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm sm:p-5"
            >
              <StatIcon className="size-5 text-blue-300" />

              <p className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                {value}
              </p>

              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
