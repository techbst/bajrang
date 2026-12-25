"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bike,
  Boxes,
  Globe2,
  Search,
  ShieldCheck,
  Truck
} from "lucide-react";

import { PartsSearchHero } from "./parts-search-hero";
import HeroSection from "./hero-section-bottom";
import { getImageUrl } from "@/lib/image-url";
import Image from "next/image";

type CatalogueVariant =
  | string
  | {
      name: string;
      code?: string;
      slug?: string;
      assembly?: string;
      partCount?: number;
    };

type CatalogueModel = {
  name: string;
  slug?: string;
  type?: string;
  image?: string;
  imageAlt?: string;
  variants?: CatalogueVariant[];
  variantCount?: number;
  partCount?: number;
};

type BrandCatalogueData = {
  models?: CatalogueModel[];
  modelCount?: number;
  variantCount?: number;
  fastMovingPartCount?: number;
  partGroupCount?: number;
  vehicleGroup?: string;
  description?: string;
};

type BrandCatalogueProps = {
  brand: string;
  brandSlug: string;
  logo?: string;
  partCount?: number;
  catalogue?: BrandCatalogueData;
  assembly?: string;
  assemblyCategory?: string;
};
const getAvailableFilters = (models: CatalogueModel[]) => {
  const types = [
    ...new Set(
      models.map((model) => model.type?.toLowerCase().trim()).filter(Boolean)
    )
  ];

  const filterOptions = [
    {
      label: "Motorcycles",
      value: "motorcycle",
      types: ["motorcycle", "motorcycles"]
    },
    { label: "Scooters", value: "scooter", types: ["scooter", "scooters"] },
    { label: "Cars", value: "cars", types: ["car", "cars"] },
    {
      label: "Heavy Vehicles",
      value: "heavy vehicles",
      types: ["heavy vehicle", "heavy vehicles"]
    },
    {
      label: "Commercial Vehicles",
      value: "commercial vehicles",
      types: ["commercial vehicle", "commercial vehicles"]
    }
  ];

  return [
    { label: "All Models", value: "all" },
    ...filterOptions.filter((filter) =>
      filter.types.some((type) => types.includes(type))
    )
  ];
};
const slugifyCatalogueName = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function BrandCatalogue({
  brand,
  brandSlug,
  logo,
  partCount = 0,
  catalogue,
  assembly,
  assemblyCategory
}: BrandCatalogueProps) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  const models = catalogue?.models ?? [];
  const availableFilters = useMemo(() => getAvailableFilters(models), [models]);
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleShortcut);

    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const getVariantName = (variant: CatalogueVariant) =>
    typeof variant === "string" ? variant : variant.name;

  const getVariantSlug = (variant: CatalogueVariant) =>
    typeof variant === "string"
      ? slugifyCatalogueName(variant)
      : (variant.slug ?? slugifyCatalogueName(variant.name));

  const getVariantAssembly = (variant: CatalogueVariant) =>
    typeof variant === "string" ? undefined : variant.assembly;

  const filteredModels = useMemo(() => {
    const search = query.trim().toLowerCase();

    return models.filter((model) => {
      const modelType = model.type?.toLowerCase() ?? "";

      const matchesFilter =
        activeFilter === "all" ||
        modelType === activeFilter ||
        (activeFilter === "motorcycle" && modelType === "motorcycles") ||
        (activeFilter === "scooter" && modelType === "scooters");

      const matchesSearch =
        !search ||
        model.name.toLowerCase().includes(search) ||
        model.variants?.some((variant) => {
          const name = getVariantName(variant).toLowerCase();
          const code =
            typeof variant === "string"
              ? ""
              : (variant.code?.toLowerCase() ?? "");

          return name.includes(search) || code.includes(search);
        });

      return matchesFilter && matchesSearch;
    });
  }, [models, query, activeFilter]);

  const modelCount = catalogue?.modelCount ?? models.length;

  const variantCount =
    catalogue?.variantCount ??
    models.reduce(
      (total, model) =>
        total + (model.variants?.length ?? model.variantCount ?? 0),
      0
    );

  return (
    <main className="bg-primary/7">
      {/* TOP SEARCH HERO */}
      {/* <PartsSearchHero /> */}

      {/* BREADCRUMB
      <section className="relative pt-24 sm:pt-28">
        <div className="container">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/catalogue"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#0760bc] transition hover:gap-3"
            >
              <ArrowLeft size={16} />
              Back to Catalogue
            </Link>

            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:text-sm"
            >
              <Link href="/" className="transition hover:text-[#0760bc]">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/catalogue"
                className="transition hover:text-[#0760bc]"
              >
                Catalogue
              </Link>
              <span>/</span>
              <span className="font-semibold text-slate-800">{brand}</span>
            </nav>
          </div>
        </div>
      </section> 
      */}

      {/* BRAND INTRO */}
      <section className="relative isolate bg-[#071f3d] py-12 min-h-[290px]">
        <Image
          width="1920"
          height="300"
          alt="bg"
          src="/img/home/hero.webp"
          className="absolute inset-0 -z-20 size-full object-cover object-[center_40%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,10,25,0.98)_0%,rgba(2,10,25,0.88)_42%,rgba(2,10,25,0.3)_100%)]"
        />
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_300px] lg:gap-16">
            <div>
              <p className="text-primary inline-flex items-center gap-3 text-xs font-bold uppercase">
                Genuine OEM Parts Catalogue
                <span
                  aria-hidden="true"
                  className="h-px w-8 shrink-0 bg-[#0760bc]"
                ></span>
              </p>

              <h2 className="mt-1 text-2xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-4xl">
                {brand} Genuine Spare Parts Catalogue
              </h2>
              <div className="brand_desc mt-2 text-base leading-8 text-white/70">
                {descriptionExpanded ? (
                  <>
                    <p>
                      Bajrang Auto Parts is a trusted supplier and exporter of
                      genuine OEM Hyundai motorcycle and scooter spare parts
                      from India, serving importers, distributors and workshops
                      across 36+ countries. Our catalogue covers 6 Hyundai
                      models across 6 catalogue variants, organised by assembly
                      and featuring original Hyundai part numbers for accurate
                      identification.
                    </p>
                    <p className="mt-2">
                      Search parts by model, variant code or part number and
                      submit your enquiry to request a competitive quote. Every
                      order is carefully inspected for OEM specifications,
                      securely packed for international delivery and dispatched
                      from major Indian ports with complete export and customs
                      documentation.
                    </p>
                    <button
                      type="button"
                      onClick={() => setDescriptionExpanded(false)}
                      aria-expanded="true"
                      className="mt-1 font-semibold text-[#0760bc] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0760bc]"
                    >
                      Read less
                    </button>
                  </>
                ) : (
                  <div>
                    <p className="line-clamp-2">
                      Bajrang Auto Parts is a trusted supplier and exporter of
                      genuine OEM Hyundai motorcycle and scooter spare parts
                      from India, serving importers, distributors and workshops
                      across 36+ countries. Our catalogue covers 6 Hyundai
                      models across 6 catalogue variants, organised by assembly
                      and featuring original Hyundai part numbers for accurate
                      identification.
                    </p>
                    <button
                      type="button"
                      onClick={() => setDescriptionExpanded(true)}
                      aria-expanded="false"
                      className="inline-block font-semibold text-[#0760bc] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0760bc]"
                    >
                      … Read more
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* <div className="relative mx-auto w-full max-w-[260px] lg:max-w-[300px]">
              <div className="absolute -inset-5 rounded-full bg-blue-100/70 blur-2xl" />

              <div className="relative flex aspect-square items-center justify-center rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(16,43,76,0.08)]">
                {logo ? (
                  <img
                    src={getImageUrl(logo)}
                    alt={`${brand} logo`}
                    className="max-h-32 max-w-full object-contain"
                  />
                ) : (
                  <div className="text-center">
                    <Bike className="mx-auto h-16 w-16 text-[#0760bc]" />
                    <span className="mt-4 block text-2xl font-bold text-[#102b4c]">
                      {brand}
                    </span>
                  </div>
                )}
              </div>

              <div className="absolute -right-4 -bottom-5 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-xl">
                <div className="text-2xl font-bold text-[#0760bc]">36+</div>
                <div className="text-xs font-medium text-slate-500">
                  Export Countries
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* MODELS AND VARIANTS */}
      <section className="border-y border-slate-200 bg-white py-12 lg:py-12">
        <div className="container">
          <div className="w-full">
            <div>
              {/* <p className="text-primary inline-flex items-center gap-3 text-xs font-bold uppercase">
                Explore the Catalogue
                <span
                  aria-hidden="true"
                  className="h-px w-8 shrink-0 bg-[#0760bc]"
                ></span>
              </p> */}
              <div className="flex flex-col md:flex-row justify-between">
                <div>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#102b4c] sm:text-4xl">
                    Models &amp; Variants
                  </h2>

                  <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-500 sm:text-base">
                    Browse compatible parts by model and variant. Select your
                    vehicle to explore the available OEM spare parts.
                  </p>
                </div>
                <div className="flex flex-col justify-end">
                  <div>
                  <div className="relative lg:max-w-lg lg:min-w-[400px] mb-2">
                    <Search
                      size={18}
                      className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      ref={searchRef}
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search model, variant or code..."
                      className="h-12 w-full rounded-xl border border-slate-200 bg-[#f8fafc] pr-4 pl-11 text-sm text-slate-800 transition outline-none placeholder:text-slate-400 focus:border-[#0760bc] focus:bg-white focus:ring-4 focus:ring-blue-100"
                    />

                    <span className="absolute top-1/2 right-3 hidden -translate-y-1/2 rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold text-slate-400 sm:block">
                      Ctrl K
                    </span>
                  </div>
                  <div className="text-sm font-medium text-slate-500 text-right">
                    Showing{" "}
                    <span className="font-bold text-[#102b4c]">
                      {filteredModels.length}
                    </span>{" "}
                    of {models.length} models
                  </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SEARCH AND FILTERS */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* <div className="flex flex-wrap gap-2">
              {availableFilters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold transition sm:text-sm ${
                    activeFilter === filter.value
                      ? "bg-[#0760bc] text-white shadow-lg shadow-blue-900/15"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-[#0760bc]"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div> */}
          </div>

          {/* MODEL CARDS */}
          {filteredModels.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-3 xl:grid-cols-4">
              {filteredModels.map((model, index) => {
                const modelSlug =
                  model.slug ?? slugifyCatalogueName(model.name);

                return (
                  <article
                    key={`${modelSlug}-${index}`}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(16,43,76,0.09)]"
                  >
                    <div className="relative flex h-48 items-center justify-center overflow-hidden bg-[#f3f7fb] p-6">
                      {model.image ? (
                        <img
                          src={getImageUrl(model.image)}
                          alt={model.imageAlt ?? model.name}
                          className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <Bike className="h-20 w-20 text-slate-300" />
                      )}

                      {model.type && (
                        <span className="absolute top-4 left-4 rounded-full border border-slate-200 bg-white/90 px-3 py-1 text-[10px] font-bold tracking-wider text-slate-600 uppercase">
                          {model.type}
                        </span>
                      )}

                      <span className="absolute right-4 bottom-4 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#0760bc] shadow-sm">
                        {model.variants?.length ?? model.variantCount ?? 0}{" "}
                        Variants
                      </span>
                    </div>

                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-bold text-[#102b4c]">
                            {model.name}
                          </h3>
                          <p className="mt-1 text-xs text-slate-500">
                            {model.partCount
                              ? `${model.partCount} parts available`
                              : "Genuine OEM spare parts"}
                          </p>
                        </div>
                      </div>

                      {model.variants && model.variants.length > 0 && (
                        <div className="mt-5 border-t border-slate-100 pt-4">
                          <p className="mb-3 text-[11px] font-bold tracking-wider text-black uppercase">
                            Available Variants
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {model.variants.map((variant, variantIndex) => {
                              const variantName = getVariantName(variant);
                              const variantSlug = getVariantSlug(variant);
                              const variantAssembly =
                                getVariantAssembly(variant);

                              const vehicleUrl = `/brands/${brandSlug}/vehicles/${variantSlug}`;

                              const variantUrl = variantAssembly
                                ? `${vehicleUrl}?assembly=${encodeURIComponent(
                                    variantAssembly
                                  )}`
                                : vehicleUrl;

                              return (
                                <Link
                                  key={`${variantSlug}-${variantIndex}`}
                                  href={variantUrl}
                                  className="bg-primary/8 text-priamry hover:border-priamry hover:bg-primary inline-flex items-center gap-1.5 rounded-lg border border-blue-200 px-3 py-2 text-xs font-medium transition hover:text-[#fff]"
                                >
                                  {variantName}
                                  <ArrowUpRight size={12} />
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {assembly && (
                        <Link
                          href={`/brands/${brandSlug}?assembly=${encodeURIComponent(
                            assembly
                          )}`}
                          className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#0760bc] hover:underline"
                        >
                          View {assemblyCategory ?? "assembly"} catalogue
                          <ArrowRight size={13} />
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-[#f8fafc] px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#0760bc]">
                <Search size={24} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#102b4c]">
                No models found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try another model name, variant or catalogue code.
              </p>

              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveFilter("all");
                }}
                className="mt-5 text-sm font-semibold text-[#0760bc] hover:underline"
              >
                Clear search and filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* BOTTOM EXPORT HERO */}
      <HeroSection />
    </main>
  );
}
