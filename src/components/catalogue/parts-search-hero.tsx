
"use client";

import { PartsFinder } from "@/components/catalogue/parts-finder";
import { Container } from "@/components/common/container";

export function PartsSearchHero() {
  return (
    <section className="relative isolate mt-[calc(-1*var(--store-header-height))]  bg-[#071f3d] pb-0 pt-(--store-header-height) text-white z-1">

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

      <Container className="pt-14 sm:pt-16 lg:pt-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center text-center">

          {/* Heading */}
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-200">
              Find the right part, faster
            </span>

            <h2 className="mt-1 text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl">
              Search by{" "}
              <span className="text-blue-300">part number,</span> name, or
              brand
            </h2>
          </div>

          {/* Search Form */}
          <div className="relative z-10 mt-8 mb-[-56px] w-full">
            <PartsFinder />
          </div>

        </div>
      </Container>
    </section>
  );
}
