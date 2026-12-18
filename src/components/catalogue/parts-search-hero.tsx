
"use client";

import { SearchModule } from "@/components/catalogue/search-module";
import { Container } from "@/components/common/container";

export function PartsSearchHero({ showSearch = true }: { showSearch?: boolean }) {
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
            <span className="inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-blue-200">
              Find the Parts You Need, Without the Hassle
            </span>

            <div className="mt-1 max-w-2xl text-xl leading-[1.18] font-extrabold tracking-tight text-white sm:text-4xl">Quickly search and explore our wide range of spare parts.</div>
          </div>

        </div>
      </Container>

    {showSearch ? <>
    {/* Search Form */}
          <div className="relative z-10 mt-8 w-full bg-white">
            <div className="container">
            <SearchModule />
            </div>
          </div>
    </> : null}

    </section>
  );
}
