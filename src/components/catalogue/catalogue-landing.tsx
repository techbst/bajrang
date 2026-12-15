"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  CarFront,
  Truck,
  Wrench
} from "lucide-react";
import { Container } from "@/components/common/container";
import { brandGroups } from "@/components/navigation/navigation-data";
import { PartsFinder } from "@/components/catalogue/parts-finder";
import { CompanyCta } from "@/components/company/company-cta";
import { SectionEyebrow } from "@/components/common/section-eyebrow";
import { buttonVariants } from "@/components/ui/button";
import type { ApiVehicleBrand } from "@/lib/api/catalogue";
import BrandImage from "../common/brand-image";
import { PartsSearchHero } from "./parts-search-hero";
import HeroSection from "./hero-section-bottom";
import { getImageUrl } from "@/lib/image-url";

type CategoryKey = "car" | "motorcycle" | "truck";
const categories: Record<
  CategoryKey,
  {
    label: string;
    group: keyof typeof brandGroups;
    description: string;
    icon: typeof CarFront;
  }
> = {
  car: {
    label: "Car parts",
    group: "car",
    description: "Source car spares by brand and vehicle model.",
    icon: CarFront
  },
  motorcycle: {
    label: "Motorcycle parts",
    group: "motorcycle",
    description: "Browse two-wheeler parts by make and model.",
    icon: Wrench
  },
  truck: {
    label: "Truck & HCV parts",
    group: "tractor",
    description: "Find parts for trucks, commercial vehicles, and tractors.",
    icon: Truck
  }
};

export function CatalogueLanding({
  category = "motorcycle",
  apiBrands = []
}: {
  category?: string;
  apiBrands?: ApiVehicleBrand[];
}) {
  const selected = (
    category in categories ? category : "motorcycle"
  ) as CategoryKey;
  const details = categories[selected];
  const staticBrands = brandGroups[details.group];
  const brands = apiBrands.map((brand) => ({
    ...brand,
    slug: slugify(brand.name),
    short:
      brand.imageUrl ??
      staticBrands.find(
        (item) => item.name.toLowerCase() === brand.name.toLowerCase()
      )?.short ??
      "/img/brands/our-term-1.webp"
  }));
  const [brandSearch, setBrandSearch] = useState("");

  const filteredBrands = brands.filter((brand) =>
    brand.name.toLowerCase().includes(brandSearch.toLowerCase().trim())
  );

  return (
    <main className="bg-[#f6f9fc]">

      {/* TOP SEARCH HERO */}
      <PartsSearchHero />


      <section className="bg-[#f6f9fc] pt-30 pb-7 sm:pt-30 lg:pt-30">
        <Container>
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#0760bc]">Browse by brand</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#102b4c] sm:text-4xl">
                Explore <span className="text-[#0760bc]">{selected === "car" ? "Car" : selected === "truck" ? "Truck" : "Motorcycle"}</span> Parts by Vehicle Brands
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
                Select a brand to discover compatible vehicle models and browse available spare parts.
              </p>
            </div>
            <label className="flex h-12 w-full items-center gap-3 rounded-xl border border-[#dce9f5] bg-white px-4 shadow-sm md:max-w-[330px]">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 fill-none stroke-[#0760bc]" strokeWidth="1.8">
                <circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" />
              </svg>
              <input
                type="search"
                placeholder="Search your brand..."
                aria-label="Search your brand"
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                className="min-w-0 flex-1 border-0 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
            </label>
          </div>

          <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {filteredBrands.map((brand) => {
              const modelData = brand as typeof brand & {
                models?: Array<string | { name?: string; modelName?: string; title?: string }>;
                vehicleModels?: Array<string | { name?: string; modelName?: string; title?: string }>;
                vehicles?: Array<string | { name?: string; modelName?: string; title?: string }>;
              };

              const modelList = (modelData.models ?? modelData.vehicleModels ?? modelData.vehicles ?? [])
                .map((item) =>
                  typeof item === "string" ? item : item.name ?? item.modelName ?? item.title ?? ""
                )
                .filter(Boolean)
                .slice(0, 6);

              return (
                <Link
                  key={brand.slug}
                  href={`/brands/${brand.slug}`}
                  className="group flex min-w-0 flex-col rounded-2xl border border-[#dce9f5] bg-white p-5 shadow-[0_7px_22px_rgba(15,69,119,0.045)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_34px_rgba(7,96,188,0.12)] sm:p-6"
                >
                  <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                    <span className="grid size-18 shrink-0 place-items-center rounded-xl border border-slate-100 bg-slate-50 p-2">
                      <BrandImage
                        src={brand.short}
                        alt={`${brand.name} logo`}
                      />
                    </span>

                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-extrabold text-[#102f52]">
                        {brand.name}
                      </h3>

                      {modelList.length > 0 ? (
                        <div className="grid grid-cols-2 gap-2">
                          {modelList.map((model) => (
                            <span key={model} className="text-[14px] text-slate-600">
                              {model}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[14px] text-slate-500">
                          {brand.modelCount
                            ? `${brand.modelCount} compatible vehicle models`
                            : "Explore compatible vehicle models"}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 mt-5">
                    <span className="text-primary font-semibold text-[14px]">Browse Parts </span>
                    <span className="grid size-7 place-items-center rounded-full bg-primary text-white transition">
                      <ArrowUpRight className="size-3" />
                    </span>
                  </div>
                </Link>
              );
            })}
            {filteredBrands.length === 0 && (
              <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
                <h3 className="text-lg font-bold text-[#102f52]">
                  No brands found
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  No brands match "{brandSearch}". Try another brand name.
                </p>
                <button
                  type="button"
                  onClick={() => setBrandSearch("")}
                  className="mt-4 text-sm font-bold text-[#0760bc] hover:underline"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </Container>
      </section>

      <section className="bg-white pb-14 sm:pb-16">
        <Container>
          <div className="relative isolate grid gap-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#08284a] to-[#0759a4] px-6 py-9 text-white shadow-[0_15px_35px_rgba(5,61,111,0.13)] sm:px-10 sm:py-11 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-44 size-96 rounded-full border border-white/15 shadow-[0_0_0_35px_rgba(193,224,250,0.035),0_0_0_75px_rgba(193,224,250,0.025)]" />
            <div className="relative">
              <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.14em] text-blue-200">NEED HELP SOURCING THE RIGHT PART?</p>
              <h2 className="text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">Looking for a Part That's Not in Our Catalogue?</h2>
              {/* <h3 className="mt-3 text-base font-semibold text-blue-100 sm:text-lg">Send us a part number or vehicle detail</h3> */}
              <p className="mt-2 max-w-3xl text-sm leading-6 text-blue-100/85">Share your part number, OEM reference, or vehicle details. Our team will help you explore reliable OEM and aftermarket sourcing options to meet your business requirements.</p>
            </div>
            <div className="relative flex md:justify-end">
              <Link href="/contact" className="inline-flex items-center gap-3 rounded-lg bg-white px-5 py-3.5 text-sm font-extrabold text-[#0760bc] shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50">
                Send an enquiry <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>


      {/* <Container className="pt-8 sm:pt-10">
        <section
          aria-labelledby="parts-search-title"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_32px_rgba(16,36,74,0.07)] sm:p-7"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionEyebrow>Search catalogue</SectionEyebrow>
              <h2
                id="parts-search-title"
                className="mt-2 text-xl font-bold text-slate-950 sm:text-2xl"
              >
                Search by part number, name, or brand
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-500">
              Have an OEM number or product description? Search the catalogue or
              send it to our team.
            </p>
          </div>
          <PartsFinder className="mt-5 border-0 p-0 shadow-none sm:p-0" />
        </section>

        <section className="mt-10" aria-labelledby="browse-brand-title">
          <div>
            <SectionEyebrow>Browse by brand</SectionEyebrow>
            <h2
              id="browse-brand-title"
              className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
            >
              Choose a vehicle maker
            </h2>
            <p className="mt-2 text-sm text-slate-600">{details.description}</p>
          </div>
          <nav
            aria-label="Vehicle category"
            className="mt-5 grid grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-white p-1 sm:mt-6 sm:gap-2 sm:p-1.5"
          >
            {Object.entries(categories).map(([key, value]) => (
              <Link
                key={key}
                href={`/catalogue?category=${key}`}
                aria-current={selected === key ? "page" : undefined}
                className={`flex min-h-10 items-center justify-center rounded-lg px-2 py-2 text-center text-[11px] leading-tight font-semibold transition-colors sm:min-h-11 sm:px-4 sm:text-sm ${selected === key ? "bg-primary text-white shadow-sm" : "hover:text-primary text-slate-600 hover:bg-blue-50"}`}
              >
                {value.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {brands.map((brand) => {
              const models = brand.modelCount;
              return (
                <article
                  key={brand.slug}
                  className="group flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(16,36,74,0.045)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_36px_rgba(7,96,188,0.11)]"
                >
                  <Link
                    href={`/brands/${brand.slug}`}
                    className="flex min-w-0 items-center gap-4"
                    aria-label={`Browse ${brand.name} parts`}
                  >
                    <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-slate-50 p-2">
                      <img
                        src={getImageUrl(brand.short)}
                        alt={`${brand.name} logo`}
                        className="size-full object-contain"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="group-hover:text-primary block truncate text-base font-bold text-slate-900">
                        {brand.name}
                      </span>
                      <span className="mt-1 block text-xs text-slate-500">
                        {models
                          ? `${models} vehicle models`
                          : "Browse catalogue"}
                      </span>
                    </span>
                  </Link>
                  <Link
                    href={`/brands/${brand.slug}`}
                    className="text-primary mt-4 inline-flex items-center gap-1.5 text-sm font-bold"
                  >
                    Browse parts{" "}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </article>
              );
            })}
            {selected === "motorcycle" ? (
              <article className="flex min-h-[190px] flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5">
                <div>
                  <span className="inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold tracking-wide text-amber-700">
                    COMING SOON
                  </span>
                  <h3 className="mt-4 text-base font-bold text-slate-900">
                    KTM
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Ask us about sourcing availability.
                  </p>
                </div>
                <Link
                  href="/contact?brand=KTM"
                  className="text-primary mt-4 inline-flex items-center gap-1.5 text-sm font-bold"
                >
                  Enquire <ArrowRight className="size-4" />
                </Link>
              </article>
            ) : null}
          </div>
        </section>

        <CompanyCta
          eyebrow="Can't find your part?"
          title="Send us a part number or vehicle detail"
          description="We can check additional OEM and aftermarket sourcing options for your business."
          label="Send an enquiry"
          className="mt-10"
        />
      </Container> */}
       <HeroSection />
    </main>
  );
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

