import Link from "next/link";
import Image from "next/image";
import { CarFront, Truck, Wrench } from "lucide-react";
import { PartsSearchHero } from "@/components/catalogue/parts-search-hero";
import { getCatalogueBrands } from "@/lib/api/catalogue";
import { getImageUrl } from "@/lib/image-url";
import { createMetadata } from "@/lib/seo/metadata";

const categories = [
  { id: "car", label: "Car", description: "Browse passenger vehicle brands and compatible car parts.", icon: CarFront },
  { id: "motorcycle", label: "Bike", description: "Explore motorcycle brands and two-wheeler parts.", icon: Wrench },
  { id: "truck", label: "Tractor & HCV Parts", description: "Find parts for tractors, trucks, and heavy commercial vehicles.", icon: Truck }
] as const;

export const metadata = createMetadata({
  title: "Explore Parts Categories",
  description: "Browse automotive spare parts by car, bike, tractor, and HCV categories.",
  path: "/categories"
});

export default async function CategoriesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const requestedCategory = (await searchParams).category;
  const active = categories.some((item) => item.id === requestedCategory) ? requestedCategory! : "car";
  const brands = await getCatalogueBrands(active);

  return <main className="min-h-[65vh] bg-[#f6f9fc]">
    {/* <PartsSearchHero /> */}
    <section className="container py-12 sm:py-16">
      <header className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">Explore More Categories</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102b4c] sm:text-4xl">Shop Parts by Vehicle Type</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">Choose a vehicle category to find brands and browse compatible spare parts.</p>
      </header>

      <nav aria-label="Vehicle categories" className="mx-auto mt-8 grid max-w-4xl grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-white sm:grid-cols-3">
        {categories.map(({ id, label, icon: Icon }) => <Link key={id} href={`/categories?category=${id}`} scroll={false} aria-current={active === id ? "page" : undefined} className={`flex min-h-14 items-center justify-center gap-2 border-b border-slate-200 px-3 py-4 text-center text-sm font-bold transition-colors last:border-0 sm:border-b-0 sm:border-r ${active === id ? "bg-primary text-white" : "text-slate-600 hover:bg-blue-50 hover:text-primary"}`}>
          <Icon className="size-4 shrink-0" aria-hidden="true" />{label}
        </Link>)}
      </nav>

      <div className="mt-9 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div><h2 className="text-xl font-extrabold text-[#102b4c]">{categories.find((item) => item.id === active)?.label} brands</h2><p className="mt-1 text-sm text-slate-500">{categories.find((item) => item.id === active)?.description}</p></div>
        <p className="text-sm font-semibold text-slate-500">{brands.length} {brands.length === 1 ? "brand" : "brands"}</p>
      </div>

      {brands.length ? <div className="mt-5 flex flex-wrap justify-center gap-4">
        {brands.map((brand) => <Link key={brand.id} href={`/brands/${brand.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`} className="group flex min-h-32 w-[calc(50%-8px)] flex-col rounded-lg border border-border bg-card px-0 pt-5 transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_45px_rgba(7,96,188,0.12)] sm:w-[calc(33.333%-11px)] lg:w-[calc(16.666%-14px)]">
          <div className="relative mx-auto flex h-20 w-full max-w-26 items-center justify-center">
            {brand.imageUrl ? <Image src={getImageUrl(brand.imageUrl)} alt={`${brand.name} logo`} width={104} height={68} className="max-h-17 object-contain" /> : <span className="grid size-full place-items-center text-center text-xl font-bold text-primary">{brand.name}</span>}
          </div>
          <div className="mt-5 flex items-center justify-center gap-3 bg-primary/5 py-3 text-center text-sm text-muted-foreground">
            <span><strong className="font-semibold text-primary">{brand.listingCount.toLocaleString("en-IN")}</strong> Spare Parts</span>
          </div>
        </Link>)}
      </div> : <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center"><h3 className="font-bold text-slate-900">No brands available</h3><p className="mt-2 text-sm text-slate-500">There are no brands listed for this category right now.</p></div>}
    </section>
  </main>;
}
