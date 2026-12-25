"use client";

import Link from "next/link";
import { useState } from "react";
import { SectionEyebrow } from "@/components/common/section-eyebrow";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Minus, Plus, ShoppingCart, Wrench } from "lucide-react";
import { useCatalogueCartStore } from "@/stores/catalogue-cart-store";
import { useCartStore } from "@/stores/cart-store";
import type { AssemblyPart } from "@/lib/catalogue-assembly-parts";
import { PartsSearchHero } from "./parts-search-hero";
import { getImageUrl } from "@/lib/image-url";
import { WhyChoose } from "../home/why-choose";

export function AssemblyDetail({
  brand,
  brandSlug,
  vehicle,
  vehicleSlug,
  assemblyCode,
  assemblyName,
  partCount,
  parts,
  vehicleImage,
  relatedAssemblies
}: {
  brand: string;
  brandSlug: string;
  vehicle: string;
  vehicleSlug: string;
  assemblyCode: string;
  assemblyName: string;
  partCount: number;
  parts: AssemblyPart[];
  vehicleImage?: string;
  relatedAssemblies: { code: string; name: string; partCount: number; image?: string }[];
}) {
  const addItem = useCatalogueCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);
  const [added, setAdded] = useState(false);
  const [productFilter, setProductFilter] = useState("All");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [activeImage, setActiveImage] = useState(0);
  const galleryImages = Array.from(new Map(parts.flatMap((part) => part.details?.media ?? []).filter((media) => media.url).map((media) => [media.url, media])).values());
  const visibleParts = parts.filter((part) => productFilter === "All" || part.productType === productFilter);

  function addPart(part: AssemblyPart, quantity = quantities[part.partNumber] ?? part.quantity) {
    addItem({ partNumber: part.partNumber, description: part.name, productType: part.productType, brand, carMake: vehicle, partsOrigin: part.productType, partsCategory: assemblyName, partsSubCategory: part.productType, vehicle, assemblyCode, assemblyName }, quantity);
    setAdded(true);
    openCart();
  }

  function addAllParts() {
    parts.forEach((part) => addPart(part));
  }

  return (
    <main className="min-h-[70vh] bg-slate-50">
   {/* <PartsSearchHero />  */}
   {/*
   <Breadcrumbs brand={brand} brandSlug={brandSlug} vehicle={vehicle} vehicleSlug={vehicleSlug} assembly={assemblyCode} /> */} <div className="container pt-28 pb-20">
     <div className="mb-8">
       <section className="">
         <SectionEyebrow>{brand} · Assembly</SectionEyebrow>
         <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
           <div>
             <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{assemblyCode} {assemblyName}</h1>
             <p className="mt-2 text-sm text-slate-500">{brand} {vehicle}{partCount > 0 ? ` · ${partCount} parts` : ""}</p>
           </div> {parts.length > 0 ? ( <button type="button" onClick={addAllParts} className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-white transition hover:bg-blue-800">
             <ShoppingCart className="size-4" /> Add all {parts.length} parts
           </button>) : (
           <Link href="/contact" className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-white">Request Availability</Link>)}
         </div> {added ? <div role="status" className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
           <span className="inline-flex items-center gap-2">
             <Check className="size-4" /> Parts added to your enquiry cart.
           </span>
           <Link href="/cart" className="font-bold underline underline-offset-2">View cart</Link>
         </div> : null}
       </section>
     </div>
     <div className="grid gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] xl:gap-10">
       <div className="min-w-0">
         <section aria-label="Assembly image gallery" className="sticky top-[calc(var(--store-header-height)+0rem)] self-start overflow-hidden rounded-2xl border border-slate-200 bg-white">
           <div className="relative w-full grid aspect-square min-h-[400px] place-items-center sm:max-h-[420px]"> {galleryImages.length > 0 ? <img src={getImageUrl(galleryImages[activeImage]?.url)} alt={`${assemblyName} assembly image ${activeImage + 1}`} className="h-full w-full object-contain p-5 sm:p-8 max-h-[380px]" /> : vehicleImage ? <img src={getImageUrl(vehicleImage)} alt={`${brand} ${vehicle}`} className="h-full w-full object-contain p-6 sm:p-10" /> : <div className="flex flex-col items-center text-slate-300">
               <Wrench className="size-20" strokeWidth={1.2} />
               <span className="mt-3 text-xs font-semibold uppercase tracking-wider">Assembly image</span>
             </div>} {galleryImages.length > 1 && <>
               <button type="button" aria-label="Previous image" onClick={()=> setActiveImage((current) => (current - 1 + galleryImages.length) % galleryImages.length)} className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-sm transition hover:border-primary hover:text-primary">
                 <ArrowLeft className="size-4" />
               </button>
               <button type="button" aria-label="Next image" onClick={()=> setActiveImage((current) => (current + 1) % galleryImages.length)} className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-sm transition hover:border-primary hover:text-primary">
                 <ArrowRight className="size-4" />
               </button>
             </>} {galleryImages.length > 0 && <span className="absolute bottom-4 right-4 rounded-full bg-slate-900/75 px-3 py-1 text-xs font-medium text-white">{activeImage + 1} / {galleryImages.length}</span>} </div> {galleryImages.length > 1 && <div className="flex gap-3 overflow-x-auto border-t border-slate-100 p-3 justify-between">{galleryImages.map((media, index) => <button key={media.url} type="button" aria-label={`Show image ${index + 1}`} aria-pressed={activeImage===index} onClick={()=> setActiveImage(index)} className={`size-15 shrink-0 overflow-hidden rounded-lg border-1 border-slate-200 bg-white transition ${activeImage === index ? "border-primary" : "hover:border-primary"}`}> <img src={getImageUrl(media.url)} alt="" className="size-full object-cover" />
             </button>)} </div>}
         </section>
         
         
       </div>
       <div className="min-w-0">
         <section className="mt-0 overflow-hidden rounded-2xl border border-primary bg-white">
           <div className="flex items-center justify-between border-b border-primary bg-primary px-5 py-4 sm:px-6">
             <div>
               <h2 className="text-base font-semibold text-white"> Parts in this assembly </h2>
               <p className="mt-1 text-sm text-white">{partCount > 0 ? `${partCount} listed parts` : "Availability on request"}</p>
             </div>
             <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">Ref · Part · Description</span>
           </div>
           <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 bg-primary/15 px-4 py-3 sm:px-6">
             <span className="mr-1 text-sm font-semibold text-slate-500">Product type</span>{["All", "OEM", "Aftermarket"].map((type) => <button key={type} type="button" onClick={()=> setProductFilter(type)} aria-pressed={productFilter === type} className={`rounded-md border px-3 py-1.5 text-sm font-semibold transition-colors ${productFilter === type ? "border-primary bg-primary text-white" : "border-slate-200 bg-white text-slate-600 hover:border-primary/40 hover:text-primary"}`}>{type}</button>)}
           </div>
           <div className="divide-y divide-slate-100">
            <div className="grid gap-3 px-4 py-4 sm:grid-cols-[36px_minmax(0,0.8fr)_0.8fr_140px] sm:px-6">
              <div className="text-sm font-bold text-slate-700">Ref #</div>
              <div className="text-sm font-bold text-slate-700">Part Number</div>
              <div className="text-sm font-bold text-slate-700">Description</div>
              <div className="text-sm font-bold text-slate-700">Qty.</div>
            </div>
            
            
             {visibleParts.map((part, index) => 
            <div key={part.partNumber} className={`grid gap-3 px-4 py-4 sm:grid-cols-[36px_minmax(0,0.8fr)_0.8fr_140px] sm:px-6 ${index % 2===0 ? "bg-white" : "bg-slate-50" }`}>
               <span className="grid text-xs font-bold text-primary">{part.ref}</span>
               <div className="min-w-0">
                 <div className="flex flex-col gap-2">
                   <Link href={`${assemblyPath(brandSlug, vehicleSlug, assemblyCode)}/parts/${encodeURIComponent(part.partNumber)}`} className="text-sm font-bold text-primary hover:underline">{part.partNumber}</Link>
                   <ProductTypeBadge productType={part.productType} />
                 </div>
                 
               </div>
               <span className="text-sm text-slate-500">{part.name}</span>
               <div className="flex shrink-0 items-center gap-2">
                 <div className="flex h-9 items-center rounded-lg border border-slate-200">
                   <button type="button" aria-label={`Decrease ${part.partNumber} quantity`} onClick={()=> setQuantities((current) => ({ ...current, [part.partNumber]: Math.max(1, (current[part.partNumber] ?? part.quantity) - 1) }))} className="grid size-8 place-items-center text-slate-500 hover:text-primary">
                     <Minus className="size-3.5" />
                   </button>
                   <span className="min-w-6 text-center text-xs font-semibold">{quantities[part.partNumber] ?? part.quantity}</span>
                   <button type="button" aria-label={`Increase ${part.partNumber} quantity`} onClick={()=> setQuantities((current) => ({ ...current, [part.partNumber]: (current[part.partNumber] ?? part.quantity) + 1 }))} className="grid size-8 place-items-center text-slate-500 hover:text-primary">
                     <Plus className="size-3.5" />
                   </button>
                 </div>
                 <button type="button" aria-label={`Add ${part.partNumber} to cart`} onClick={()=> addPart(part)} className="grid size-9 shrink-0 place-items-center rounded-md bg-primary text-white transition-colors hover:bg-primary hover:text-white">
                   <ShoppingCart className="size-4" />
                 </button>
               </div>
             </div>)} {visibleParts.length === 0 ? <p className="px-5 py-10 text-center text-sm text-slate-500">{parts.length === 0 ? "No parts are listed for this vehicle and assembly. Request Availability to check fitment." : `No ${productFilter.toLowerCase()} parts are listed in this assembly.`}</p> : null} </div>
         </section>
         <section className="mt-8">
           <div className="mb-4 flex items-end justify-between gap-3">
             <div>
               <p className="text-xs font-bold uppercase tracking-wider text-primary">Explore more</p>
               <h2 className="mt-1 text-xl font-bold text-[#102b4c]">Related assemblies</h2>
             </div>
             <Link href={`/brands/${brandSlug}/vehicles/${vehicleSlug}`} className="text-xs font-semibold text-primary hover:underline">All assemblies</Link>
           </div>
           <div className="grid gap-4 sm:grid-cols-3">{relatedAssemblies.map((assembly) =>
             <Link key={assembly.code} href={assemblyPath(brandSlug, vehicleSlug, assembly.code)} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(16,43,76,0.09)]">
               <div className="relative flex h-55 items-center justify-center overflow-hidden bg-[#fff] p-5">
                 {assembly.image ? <img src={getImageUrl(assembly.image)} alt="" className="h-full w-full object-contain transition duration-500 group-hover:scale-105" /> : <Wrench aria-hidden="true" className="size-14 text-slate-300" />}
                 <span className="absolute left-3 top-3 rounded-md bg-primary px-2.5 py-1 font-mono text-xs font-bold text-white">{assembly.code}</span>
               </div>
               <div className="flex items-center justify-between gap-3 bg-primary/10 p-4">
                 <div>
                   <h4 className="text-[14px] font-bold transition group-hover:text-[#0760bc]">{assembly.name}</h4>
                   <p className="mt-1 text-[14px] text-slate-500">{assembly.partCount} Parts</p>
                 </div>
                 <span className="flex size-7 items-center justify-center rounded-full bg-primary text-white transition group-hover:bg-black">
                   <ArrowUpRight size={14} className="shrink-0 transition" />
                 </span>
               </div>
             </Link>)}
           </div>
         </section>
         {/* <section className="mt-5 grid gap-4 sm:grid-cols-2">
           <Link href={`/brands/${brandSlug}/vehicles/${vehicleSlug}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(16,43,76,0.09)]">
           <div className="relative flex h-36 items-center justify-center overflow-hidden bg-[#f7f9fc] p-4">{vehicleImage ? <img src={getImageUrl(vehicleImage)} alt={`${brand} ${vehicle}`} className="h-full w-full object-contain transition duration-500 group-hover:scale-105" /> : <span className="text-3xl font-bold text-slate-300">{brand.slice(0, 1)}</span>}
           </div>
           <div className="flex items-center justify-between gap-3 bg-primary/10 p-3">
             <span className="line-clamp-2 text-sm font-bold text-slate-800 transition group-hover:text-primary">{brand} {vehicle}</span>
             <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-white transition group-hover:bg-black">
               <ArrowUpRight size={14} />
             </span>
           </div>
           </Link>
           <div className="rounded-2xl border border-slate-200 bg-white p-4">
             <h3 className="text-sm font-bold text-slate-900">For this vehicle</h3>
             <p className="mt-1 text-xs leading-5 text-slate-500">Explore assemblies and compatible parts for {brand} {vehicle}.</p>
             <Link href={`/brands/${brandSlug}`} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline">View vehicle catalogue
             <ArrowUpRight className="size-3.5" />
             </Link>
           </div>
         </section> */}
       </div>
     </div>
    
   </div>
    <WhyChoose />
 </main>
  );
}

function assemblyPath(brandSlug: string, vehicleSlug: string, code: string) {
  return `/brands/${brandSlug}/vehicles/${vehicleSlug}/assemblies/${slugify(code)}`;
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function ProductTypeBadge({ productType }: { productType?: string }) {
  const normalized = productType?.toLowerCase();
  const isOem = normalized === "oem";
  const isAftermarket = normalized === "aftermarket";
  const label = isOem ? "OEM" : isAftermarket ? "Aftermarket" : "Type pending";
  const style = isOem ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : isAftermarket ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200" : "bg-slate-100 text-slate-600";
  return <span className={`inline-flex `}><span className={`inline-flex rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${style}`}>{label}</span></span>;
}



