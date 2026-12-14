"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Boxes, PackageSearch, Search, Wrench } from "lucide-react";

import { PartsSearchHero } from "@/components/catalogue/parts-search-hero";
import HeroSection from "@/components/catalogue/hero-section-bottom";

type Assembly = { code: string; name: string; partCount: number; image?: string };
type AssemblyGroup = { name: string; assemblies: Assembly[] };
type VehicleCatalogueData = {
  partCount: number;
  kitCount: number;
  assemblyCategoryCount: number;
  groups: AssemblyGroup[];
  kits: Assembly[];
};

export function VehicleCatalogue({
  brand,
  brandSlug,
  vehicle,
  vehicleSlug,
  thumbnailSrc,
  catalogue
}: {
  brand: string;
  brandSlug: string;
  vehicle: string;
  vehicleSlug: string;
  thumbnailSrc?: string;
  catalogue: VehicleCatalogueData;
}) {
  const [activeGroup, setActiveGroup] = useState("all");
  const [activeTab, setActiveTab] = useState<"assemblies" | "kits">("assemblies");
  const [query, setQuery] = useState("");
  const groups = activeTab === "assemblies"
    ? catalogue.groups
    : catalogue.kitCount > 0 ? [{ name: "Kits", assemblies: catalogue.kits }] : [];
  const filteredGroups = useMemo(() => {
    const search = query.trim().toLowerCase();
    return groups
      .filter((group) => activeGroup === "all" || group.name === activeGroup)
      .map((group) => ({
        ...group,
        assemblies: group.assemblies.filter((assembly) =>
          `${assembly.code} ${assembly.name}`.toLowerCase().includes(search)
        )
      }))
      .filter((group) => group.assemblies.length > 0);
  }, [groups, activeGroup, query]);

  const chooseTab = (tab: "assemblies" | "kits") => {
    setActiveTab(tab);
    setActiveGroup("all");
  };

  return (
    <main className="bg-[#f6f9fc]">
      <PartsSearchHero />

      <section className="pb-14 pt-28 sm:pb-16">
        <div className="container">


          <div className="grid items-center gap-10 lg:grid-cols-[1fr_500px] lg:gap-16">
            <div>
              <p className="inline-flex items-center gap-3 text-xs font-bold uppercase text-primary">
                Genuine OEM Parts Catalogue <span aria-hidden="true" className="h-px w-8 bg-[#0760bc]" />
              </p>
              <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#102b4c] sm:text-4xl lg:text-5xl">
                {brand} {vehicle} Spare Parts
              </h1>
              <p className="mt-5 mb-3">
                Explore a wide range of genuine OEM Hyundai Aura spare parts, including essential components and replacement parts for different vehicle assemblies. Browse parts by category, assembly name or original Hyundai part number to find the right fit for your vehicle.
              </p>

              <p>Select an assembly to view available Hyundai Aura parts, check part details and identify compatible components. Bajrang Auto Part helps importers, distributors and automotive businesses source quality genuine spare parts with reliable export support.</p>

            </div>

            <div className="relative mx-auto w-full ">
              <div className="absolute -inset-5 rounded-full bg-blue-100/70 blur-2xl" />
              <div className="relative flex items-center justify-center overflow-hidden rounded-3xl">
                <img src='https://images.financialexpressdigital.com/2023/01/Hyundai-Aura-facelift.jpg' alt="" className="h-full w-full object-contain" />
              </div>

            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-12 sm:py-16">
        <div className="container">
          <div className="mb-8">
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase text-primary">Explore the Catalogue <span aria-hidden="true" className="h-px w-8 bg-[#0760bc]" /></p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#102b4c] sm:text-4xl">Assemblies &amp; Parts</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-500 sm:text-base">Choose a category or search for an assembly to find compatible parts for this vehicle.</p>
          </div>



          <div className="filters mb-7 grid gap-4 lg:grid-cols-[minmax(0,1fr)_500px] lg:items-end">
            <div className="flex min-w-0 border-b border-slate-200" role="tablist" aria-label="Catalogue type">
              <button type="button" role="tab" aria-selected={activeTab === "assemblies"} onClick={() => chooseTab("assemblies")} className={`border-b-2 px-5 py-3 text-base font-semibold transition ${activeTab === "assemblies" ? "border-[#0760bc] text-[#0760bc]" : "border-transparent text-slate-600 hover:text-[#0760bc]"}`}>
                Assemblies ({catalogue.assemblyCategoryCount})
              </button>
              <button type="button" role="tab" aria-selected={activeTab === "kits"} onClick={() => chooseTab("kits")} className={`border-b-2 px-5 py-3 text-base font-semibold transition ${activeTab === "kits" ? "border-[#0760bc] text-[#0760bc]" : "border-transparent text-slate-600 hover:text-[#0760bc]"}`}>
                Kits ({catalogue.kitCount})
              </button>
            </div>
            <div className="relative w-full">
              <Search size={18} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search assembly or code..." aria-label="Search assemblies or codes" className="h-[48px] w-full rounded-xl border border-slate-200 bg-[#f8fafc] pl-14 pr-4 text-base text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#0760bc] focus:bg-white focus:ring-4 focus:ring-blue-100" />
            </div>
          </div>

          <nav className="mb-7 flex flex-wrap gap-2" aria-label="Assembly categories">
            <button type="button" onClick={() => setActiveGroup("all")} className={`rounded-md px-4 py-2 text-sm font-semibold transition ${activeGroup === "all" ? "bg-[#0760bc] text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-[#0760bc]"}`}>
              All <span className="ml-1 text-xs opacity-80">{activeTab === "assemblies" ? catalogue.assemblyCategoryCount : catalogue.kitCount}</span>
            </button>
            {groups.map((group) => <button key={group.name} type="button" onClick={() => setActiveGroup(group.name)} className={`rounded-md px-4 py-2 text-sm font-semibold transition ${activeGroup === group.name ? "bg-[#0760bc] text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-[#0760bc]"}`}>
              {group.name} <span className={`ml-2 text-xs font-medium px-1.5 py-0.5 rounded bg-slate-100 text-steel ${activeGroup === group.name ? "text-primary" : ""}`}>{group.assemblies.length}</span>
            </button>)}
          </nav>

          <div className="space-y-9">
            {filteredGroups.map((group) => <section key={group.name} aria-label={group.name}>
              <div className="mb-4 flex items-end justify-between gap-3 border-b border-slate-200 pb-3">
                <div className="flex items-center justify-between w-full">
                  <h3 className="text-xl font-bold text-[#102b4c]">{group.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{group.assemblies.length} {activeTab === "assemblies" ? "Assemblies" : "Kits"}</p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {group.assemblies.map((assembly) => <Link key={assembly.code} href={`/brands/${brandSlug}/vehicles/${vehicleSlug}/assemblies/${slugify(assembly.code)}${activeTab === "kits" ? "?type=kit" : ""}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(16,43,76,0.09)]">
                  <div className="relative flex h-55 items-center justify-center overflow-hidden bg-[#fff] p-5">
                    {assembly.image ? (
                      <img
                        src={getImageUrl(assembly.image)}
                        alt=""
                        className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <Wrench
                        aria-hidden="true"
                        className="size-14 text-slate-300"
                      />
                    )}
                    <span className="absolute left-3 top-3 rounded-md bg-primary px-2.5 py-1 font-mono text-xs font-bold text-white">{assembly.code}</span>

                  </div>
                  <div className="flex items-center justify-between gap-3 p-4 bg-primary/10">
                    <div>
                      <h4 className="font-bold text-[14px] transition group-hover:text-[#0760bc]">{assembly.name}</h4>
                      <p className="mt-1 text-[14px] text-slate-500">{assembly.partCount} Parts</p>
                    </div>
                    <span className="bg-primary w-7 h-7 rounded-full flex items-center justify-center text-white group-hover:bg-black">
                    <ArrowUpRight size={14} className="shrink-0 transition" />
                    </span>
                  </div>
                </Link>)}
              </div>
            </section>)}
            {filteredGroups.length === 0 && <div className="rounded-2xl border border-dashed border-slate-300 bg-[#f8fafc] px-6 py-16 text-center"><PackageSearch className="mx-auto size-9 text-slate-300" /><h3 className="mt-4 font-bold text-[#102b4c]">{activeTab === "kits" && catalogue.kitCount === 0 ? "No kits listed for this vehicle" : "No matching catalogue items"}</h3><p className="mt-2 text-sm text-slate-500">{activeTab === "kits" && catalogue.kitCount === 0 ? "Kits are not available in this vehicle catalogue yet." : "Try another assembly name or code."}</p></div>}
          </div>
        </div>
      </section>
      <HeroSection />
    </main>
  );
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function getImageUrl(src: string) {
  if (/^https?:\/\//i.test(src)) return src;
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/+$/, "");
  return backendUrl ? `${backendUrl}/${src.replace(/^\/+/, "")}` : src;
}
