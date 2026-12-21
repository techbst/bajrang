"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ShoppingCart
} from "lucide-react";
import { useState } from "react";
import { getImageUrl } from "@/lib/image-url";
import { useCatalogueCartStore } from "@/stores/catalogue-cart-store";
import { useCartStore } from "@/stores/cart-store";
import { PartsSearchHero } from "./parts-search-hero";
import { WhyChoose } from "../home/why-choose";

type Part = {
  id: string;
  partName: string;
  partNo: string | null;
  oemNo: string | null;
  partDescription: string | null;
  vehicleBrand: string | null;
  vehicleModel: string | null;
  partCategory: string | null;
  partSubcategory: string | null;
  vehicleCompatibility?: string | null;
  productBrand?: string | null;
  makeType?: string | null;
  brandCategory?: string | null;
  partMeasurement?: string | number | null;
  partWeight?: string | number | null;
  boxWeight?: string | number | null;
  boxLengthCm?: string | number | null;
  boxWidthCm?: string | number | null;
  boxHeightCm?: string | number | null;
  media: Array<{ url: string; kind: string }>;
};

export function VehiclePartDetail({
  brand,
  brandSlug,
  vehicle,
  vehicleSlug,
  part,
  relatedParts
}: {
  brand: string;
  brandSlug: string;
  vehicle: string;
  vehicleSlug: string;
  part: Part;
  relatedParts: Part[];
}) {
  const [activeImage, setActiveImage] = useState(0);
  const add = useCatalogueCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);
  const images = part.media;
  const details = [
    ["Vehicle", `${part.vehicleBrand || brand} · ${part.vehicleModel || vehicle}`],
    ["Compatibility", part.vehicleCompatibility],
    ["Product Brand", part.productBrand || part.vehicleBrand || brand],
    ["Brand Category", part.brandCategory || part.makeType],
    ["Category", part.partCategory],
    ["Measurement", part.partMeasurement ? `${part.partMeasurement}${String(part.partMeasurement).includes("cm") ? "" : " cm"}` : null],
    ["Part Weight", part.partWeight ? `${part.partWeight} kg` : null],
    ["Box Weight", part.boxWeight ? `${part.boxWeight} kg` : null],
    ["Box (cm)", [part.boxLengthCm, part.boxWidthCm, part.boxHeightCm].every((value) => value != null && value !== "") ? `${part.boxLengthCm} × ${part.boxWidthCm} × ${part.boxHeightCm}` : null]
  ].filter(([, value]) => value);
  const moveImage = (step: number) =>
    setActiveImage((current) =>
      images.length ? (current + step + images.length) % images.length : 0
    );
  function addToCart() {
    add({
      partNumber: part.partNo ?? part.oemNo ?? part.id,
      description: part.partName,
      productType: part.partCategory ?? "Spare part",
      brand,
      vehicle,
      assemblyCode: "",
      assemblyName: part.partSubcategory ?? "Vehicle parts"
    });
    openCart();
  }

  return (
    <main className="min-h-[70vh] bg-slate-50">
      <PartsSearchHero />
      {/* <div className="border-b bg-white">
        <div className="container flex min-h-14 items-center gap-2 text-sm">
          <Link href="/" className="text-slate-500">
            Home
          </Link>
          <ChevronRight className="size-4 text-slate-300" />
          <Link
            href={`/brands/${brandSlug}/vehicles/${vehicleSlug}`}
            className="text-slate-500"
          >
            {brand} {vehicle}
          </Link>
          <ChevronRight className="size-4 text-slate-300" />
          <span className="truncate font-semibold">{part.partName}</span>
      </div> */}
      <div className="container pt-28 pb-20">
        {/* <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-primary text-xs font-bold tracking-wider uppercase">
              {brand} · Part details
            </p>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {part.partNo ?? part.partName}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {brand} {vehicle} · {part.partName}
            </p>
          </div>
          <button
            type="button"
            onClick={addToCart}
            className="bg-primary inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold text-white"
          >
            <ShoppingCart className="size-4" />
            Add to cart
          </button>
        </div> */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] xl:gap-10">
          <section
            aria-label="Part image gallery"
            className="relative lg:sticky lg:top-[calc(var(--store-header-height)+0rem)] self-start overflow-hidden rounded-2xl border border-slate-200 bg-white"
          >
            <div className="relative grid min-h-[400px] place-items-center sm:max-h-[460px] w-full">
              {images[activeImage] ? (
                <img
                  src={getImageUrl(images[activeImage].url)}
                  alt={`${part.partName} image ${activeImage + 1}`}
                  className="max-h-[380px] object-contain p-8"
                />
              ) : (
                <span className="text-sm text-slate-400">
                  No image available
                </span>
              )}
              {images.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => moveImage(-1)}
                    className="hover:border-primary hover:text-primary absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-sm"
                  >
                    <ArrowLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => moveImage(1)}
                    className="hover:border-primary hover:text-primary absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-sm"
                  >
                    <ArrowRight className="size-4" />
                  </button>
                  <span className="absolute right-4 bottom-4 rounded-full bg-slate-900/75 px-3 py-1 text-xs font-medium text-white">
                    {activeImage + 1} / {images.length}
                  </span>
                </>
              ) : null}
            </div>
            {images.length > 0 ? (
              <div className="flex gap-3 overflow-x-auto border-t border-slate-200 p-3 justify-center">
                {images.map((image, index) => (
                  <button
                    key={image.url}
                    type="button"
                    aria-label={`Show image ${index + 1}`}
                    onClick={() => setActiveImage(index)}
                    className={`size-16 shrink-0 overflow-hidden rounded-lg border bg-white p-1 ${activeImage === index ? "border-primary ring-primary ring-1" : "hover:border-primary border-slate-200"}`}
                  >
                    <img
                      src={getImageUrl(image.url)}
                      alt=""
                      className="size-full object-contain"
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </section>
          <div>
          <section className="border-primary min-w-0 overflow-hidden rounded-2xl border bg-white">
            <div className="border-primary bg-primary flex items-center justify-between border-b px-5 py-5 text-white sm:px-7">
              <div>
                <h1 className="text-[30px] font-semibold">{part.partNo}</h1>
                
              </div>
              <button
            type="button"
            onClick={addToCart}
            className="bg-white inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold text-primary hover:bg-black hover:text-white"
          >
            <ShoppingCart className="size-4" />
            Add to cart
          </button>
             
            </div>
            <div className="bg-primary/15 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-7">
              <span className="text-sm font-semibold text-slate-500">
                {brand} {vehicle}
              </span>
               <span className="rounded-md bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                {part.partCategory ?? "Spare part"}
              </span>
            </div>
            <div className="p-5 sm:p-7">
              <div className="grid gap-3 border-b border-slate-100 px-0 py-1 sm:grid-cols-1">
              <p className="text-lg text-black font-semibold">{part.partName}</p>
                <div
                  className="text-sm leading-6 text-slate-600 product_desc"
                  dangerouslySetInnerHTML={{
                    __html: part.partDescription || ""
                  }}
                />
              </div>
              <div className="divide-y divide-slate-100">
                {details.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid gap-3 px-0 py-4 sm:grid-cols-[minmax(130px,0.7fr)_minmax(0,1.3fr)]"
                  >
                    <div className="text-sm font-bold text-slate-700">
                      {label}
                    </div>
                    <div className="text-sm font-semibold break-words text-slate-600">
                      {value}
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addToCart}
                className="bg-primary mt-5 inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-bold text-white hover:bg-blue-800"
              >
                <ShoppingCart className="size-4" />
                Add to cart
              </button>
            </div>           

          </section>
          <section className="mt-10">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Explore more</p>
              <h2 className="mt-1 text-xl font-bold text-[#102b4c]">Related products</h2>
            </div>
            <Link href={`/brands/${brandSlug}/vehicles/${vehicleSlug}`} className="text-xs font-semibold text-primary hover:underline">All parts</Link>
          </div>
          {relatedParts.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedParts.slice(0, 6).map((relatedPart) => {
                const image = relatedPart.media.find((media) => media.url)?.url;
                return (
                  <Link key={relatedPart.id} href={`/brands/${brandSlug}/vehicles/${vehicleSlug}/parts/${encodeURIComponent(relatedPart.id)}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(16,43,76,0.09)]">
                    <div className="flex h-48 items-center justify-center overflow-hidden bg-white p-5">
                      {image ? <img src={getImageUrl(image)} alt={relatedPart.partName} className="h-full w-full object-contain transition duration-500 group-hover:scale-105" /> : <span className="text-sm font-semibold text-slate-300">No image</span>}
                    </div>
                    <div className="flex min-h-20 items-center justify-between gap-3 bg-primary/10 p-4">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold text-slate-800 transition group-hover:text-primary">{relatedPart.partName}</h3>
                        <p className="mt-1 truncate text-xs text-slate-500">{relatedPart.partNo ?? relatedPart.oemNo ?? "Part number unavailable"}</p>
                      </div>
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-white transition group-hover:bg-black"><ChevronRight className="size-4" /></span>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">No other products are currently listed for this vehicle.</p>}
        </section>
          </div>
        </div>
        
      </div>
      <WhyChoose />
    </main>
  );
}
