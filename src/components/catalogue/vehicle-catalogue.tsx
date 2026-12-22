"use client";
import Link from "next/link";
import { Check, PackageSearch, Search, ShoppingCart } from "lucide-react";
import { useMemo, useState } from "react";
import { PartsSearchHero } from "@/components/catalogue/parts-search-hero";
import { getImageUrl } from "@/lib/image-url";
import { useCatalogueCartStore } from "@/stores/catalogue-cart-store";
import { useCartStore } from "@/stores/cart-store";
type Part = {
  id: string;
  partName: string;
  partNo: string | null;
  oemNo: string | null;
  partDescription: string | null;
  partCategory: string | null;
  partSubcategory: string | null;
  makeType?: string | null;
  media: Array<{ url: string; kind: string }>;
};
export function VehicleCatalogue({
  brand,
  brandSlug,
  vehicle,
  vehicleSlug,
  parts,
  categories
  ,initialCategory
}: {
  brand: string;
  brandSlug: string;
  vehicle: string;
  vehicleSlug: string;
  parts: Part[];
  categories: string[];
  initialCategory?: string;
}) {
  const [active, setActive] = useState(() => categories.find((category) => category.toLocaleLowerCase() === initialCategory?.toLocaleLowerCase()) ?? "All");
  const [q, setQ] = useState("");
  const [activeMakeType, setActiveMakeType] = useState<"all" | "genuine" | "aftermarket">("all");
  const [addedPart, setAddedPart] = useState<string | null>(null);
  const addItem = useCatalogueCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const filtered = useMemo(
    () =>
      parts.filter(
        (p) =>
          (active === "All" || p.partCategory === active) &&
          (activeMakeType === "all" || p.makeType?.trim().toLowerCase() === activeMakeType) &&
          (!q ||
            `${p.partName} ${p.partNo ?? ""}`
              .toLowerCase()
              .includes(q.toLowerCase()))
      ),
    [active, activeMakeType, parts, q]
  );
  function addPart(part: Part) {
    addItem({
      partNumber: part.partNo ?? part.oemNo ?? part.id,
      description: part.partName,
      productType: part.partCategory ?? "Spare part",
      brand,
      vehicle,
      assemblyCode: "",
      assemblyName: part.partSubcategory ?? "Vehicle parts"
    });
    setAddedPart(part.id);
    openCart();
  }
  return (
    <main className="bg-[#f6f9fc]">
      <PartsSearchHero />
      <section className="container py-12 mt-20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-primary text-xs font-bold tracking-wider uppercase">
              {brand} · Parts Catalogue
            </p>
            <h1 className="mt-3 text-3xl font-bold text-[#102b4c]">
              {brand} {vehicle} Spare Parts
            </h1>
          </div>
          <Link
            href="/contact#enquiry-form"
            className="bg-primary rounded-xl px-6 py-3 text-sm font-bold text-white"
          >
            Request Availability
          </Link>
        </div>
      </section>
      <section className="border-y border-slate-200 bg-white py-12">
        <div className="container">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <p className="text-primary text-xs font-bold tracking-wider uppercase">
                Parts in this vehicle
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#102b4c]">
                Available Parts
              </h2>
            </div>
            <div className="relative w-full max-w-sm">
              <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search part number or name"
                className="h-11 w-full rounded-xl border border-slate-200 pr-4 pl-11"
              />
            </div>
          </div>
          <nav className="mb-8 flex flex-wrap gap-2">
            {["All", ...categories].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                className={`rounded-md px-4 py-2 text-sm font-semibold ${active === category ? "bg-primary text-white" : "border border-slate-200 text-slate-600"}`}
              >
                {category}
              </button>
            ))}
          </nav>
          <nav className="mb-8 flex flex-wrap gap-2 border-b -mb-[2px] border-slate-300" aria-label="Part type">
            {([
              ["all", "All Types"],
              ["genuine", "OEM"],
              ["aftermarket", "Aftermarket"]
            ] as const).map(([type, label]) => (
              <button
                key={type}
                type="button"
                aria-pressed={activeMakeType === type}
                onClick={() => setActiveMakeType(type)}
                className={`px-4 py-2 text-sm font-semibold ${activeMakeType === type ? "border-primary border-b text-primary" : "border-b border-transparent text-slate-600"}`}
              >
                {label}
              </button>
            ))}
          </nav>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4">
            {filtered.map((part) => {
              const image = part.media[0]?.url;
              return (
                <article
                  key={part.id}
                  className="flex min-h-[360px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <Link
                    href={`/brands/${brandSlug}/vehicles/${vehicleSlug}/parts/${encodeURIComponent(part.id)}`}
                  >
                    <div className="relative flex h-58 items-center justify-center bg-white p-6">
                      {image ? (
                        <img
                          src={getImageUrl(image)}
                          alt={part.partName}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <PackageSearch className="size-16 text-slate-300" />
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="text-primary text-lg font-semibold">
                        {part.partNo ?? part.oemNo ?? "On request"}
                      </h3>
                      <div className="mt-2 text-sm font-regular text-slate-900 leading-6">
                        {part.partName}
                      </div>
                      {/* <p className="mt-2 text-sm text-slate-500">
                        {part.partDescription ??
                          part.partSubcategory ??
                          "Genuine approved spare part for your vehicle."}
                      </p> */}
                    </div>
                  </Link>
                  <div className="mt-auto p-5 pt-0 flex gap-2">
                    <Link
                      href={`/brands/${brandSlug}/vehicles/${vehicleSlug}/parts/${encodeURIComponent(part.id)}`}
                      className="bg-white border border-primary inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg text-sm font-bold text-primary hover:bg-black hover:border-black hover:text-white"
                    >
                        View Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => addPart(part)}
                      className="bg-primary inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg text-sm font-bold text-white"
                    >
                      <ShoppingCart className="size-4" />
                      {addedPart === part.id ? "Added" : "Add to cart"}
                    </button>
                    {addedPart === part.id ? (
                      <Check className="mx-auto mt-2 size-5 text-emerald-600" />
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
