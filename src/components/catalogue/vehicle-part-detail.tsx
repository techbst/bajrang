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
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp
} from "react-icons/fa6";
import { Mail, Share2 } from "lucide-react";

type Part = {
  id: string;
  partName: string;
  partNo: string | null;
  alternatePartNo?: string | null;
  oemNo: string | null;
  manufacturerNo?: string | null;
  partDescription: string | null;
  partSpecification?: string | null;
  netWeight?: string | number | null;
  grossWeight?: string | number | null;
  vehicleBrand: string | null;
  vehicleModel: string | null;
  partCategory: string | null;
  partSubcategory: string | null;
  vehicleCompatibility?: string | null;
  compatibleModels?: Array<{ id: string; name: string; variant: string }>;
  productBrand?: string | null;
  productBrands?: string[];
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
  const [activeDetailTab, setActiveDetailTab] = useState<
    "specification" | "description" | "compatibility"
  >("specification");
  const [activeImage, setActiveImage] = useState(0);
  const add = useCatalogueCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const images = part.media;
  const details = [
    [
      "Vehicle",
      `${part.vehicleBrand || brand} · ${part.vehicleModel || vehicle}`
    ],
    ["Compatibility", part.vehicleCompatibility],
    ["Product Brand", part.productBrand || part.vehicleBrand || brand],
    ["Brand Category", part.brandCategory || part.makeType],
    ["Category", part.partCategory],
    [
      "Measurement",
      part.partMeasurement
        ? `${part.partMeasurement}${String(part.partMeasurement).includes("cm") ? "" : " cm"}`
        : null
    ],
    ["Part Weight", part.partWeight ? `${part.partWeight} kg` : null],
    ["Box Weight", part.boxWeight ? `${part.boxWeight} kg` : null],
    [
      "Box (cm)",
      [part.boxLengthCm, part.boxWidthCm, part.boxHeightCm].every(
        (value) => value != null && value !== ""
      )
        ? `${part.boxLengthCm} × ${part.boxWidthCm} × ${part.boxHeightCm}`
        : null
    ]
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
      carMake: part.vehicleBrand || brand,
      partsOrigin: part.makeType ?? "",
      partsCategory: part.partCategory ?? "",
      partsSubCategory: part.partSubcategory ?? "",
      vehicle,
      assemblyCode: "",
      assemblyName: part.partSubcategory ?? "Vehicle parts"
    });
    openCart();
  }

  function sharePart(
    platform: "facebook" | "instagram" | "linkedin" | "email" | "whatsapp"
  ) {
    const url = window.location.href;
    const text = `${part.partName} - ${part.partNo ?? part.oemNo ?? "Genuine spare part"}`;
    const encodedUrl = encodeURIComponent(url);
    const encodedText = encodeURIComponent(text);
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      instagram: "https://www.instagram.com/",
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      email: `mailto:?subject=${encodedText}&body=${encodeURIComponent(`${text}\n${url}`)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`
    };

    if (platform === "email") {
      window.location.href = shareUrls.email;
      return;
    }

    window.open(shareUrls[platform], "_blank", "noopener,noreferrer");
  }
  console.log("part", part);

  return (
    <main className="min-h-[70vh] bg-slate-50">
      <section className="relative isolate min-h-[290px] bg-[#071f3d] py-12">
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
        <div className="container flex items-center justify-between">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_300px] lg:gap-16">
            <div>
              <p className="text-primary inline-flex items-center gap-3 text-xs font-bold uppercase">
                {brand} · Parts Catalogue
                <span
                  aria-hidden="true"
                  className="h-px w-8 shrink-0 bg-[#0760bc]"
                ></span>
              </p>
              <h1 className="mt-3 text-3xl font-bold text-[#fff]">
                {brand} {part.partName}
              </h1>

              <div className="brand_desc mt-2 text-base leading-8 text-white/70">
                <p>
                  Explore a wide range of Hyundai 2021 spare parts, including
                  genuine, OEM, and aftermarket components for different vehicle
                  models. Our catalogue covers engine parts, brakes, suspension
                  components, filters, electrical parts, and body parts.
                </p>

                <a
                  type="button"
                  href={"#overview"}
                  aria-expanded="true"
                  className="mt-1 font-semibold text-[#0760bc] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0760bc]"
                >
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container pt-12 pb-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] xl:gap-10">
          <section
            aria-label="Part image gallery"
            className="relative self-start overflow-hidden rounded-2xl border border-slate-200 bg-white lg:sticky lg:top-[calc(var(--store-header-height)+0rem)]"
            id="overview"
          >
            <div className="relative grid min-h-[400px] w-full place-items-center sm:max-h-[460px]">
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
              <div className="flex justify-center gap-3 overflow-x-auto border-t border-slate-200 p-3">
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
            <h3 className="mb-6 text-[2rem] font-bold">{part.partName}</h3>
            <p className="text-md mt-2 flex items-center gap-2 text-slate-500">
              Part Number:
              <span className="flex items-center gap-2">
                <span className="border-primary text-primary rounded-md border bg-white px-3 py-2 text-sm font-medium">
                  {part.partNo ?? part.oemNo ?? "On request"}
                </span>
                <span className="border-primary text-primary rounded-md border bg-white px-3 py-2 text-sm font-medium">
                  {part.alternatePartNo ?? "09471M12061"}
                </span>
              </span>
            </p>
            <p>
              {part.partDescription ||
                "Illuminate the road ahead with genuine Head Lamps, Fog lamps and Bulbs. Always insist on buying Maruti Suzuki Genuine Parts"}
            </p>

            <section className="mt-8" aria-label="Part information">
              <nav
                className="-mb-[2px] mb-8 flex flex-wrap gap-2 border-b border-slate-300"
                aria-label="Part information tabs"
              >
                {(
                  [
                    ["specification", "Specification"],
                    ["description", "Description"],
                    ["compatibility", "Compatibility"]
                  ] as const
                ).map(([tab, label]) => (
                  <button
                    key={tab}
                    type="button"
                    aria-pressed={activeDetailTab === tab}
                    onClick={() => setActiveDetailTab(tab)}
                    className={`px-4 py-2 text-sm font-semibold ${activeDetailTab === tab ? "border-primary text-primary border-b" : "border-b border-transparent text-slate-600"}`}
                  >
                    {label}
                  </button>
                ))}
              </nav>

              {activeDetailTab === "specification" ? (
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                  <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                    <tbody className="divide-y divide-slate-200">
                      {[
                        [
                          "Brand",
                          part.vehicleBrand || brand
                        ],
                        ["Car Model", part.vehicleModel || vehicle],
                        ["Parts Origin", part.makeType || "Aftermarket"],
                        [
                          "Parts Brand",
                          part.productBrands?.join(" , ") || "OSRAM, WIX, MAHLE"
                        ],
                        ["Net Quantity", "1 Pc."],
                        // ["Country Of Origin", "India"],
                        [
                          "Compatible Part Number",
                          // part.alternatePartNo || part.oemNo || "09471M12062",
                          [part.partNo, part.alternatePartNo]
                            .filter(Boolean)
                            .join(" , ") || "09471M12062"
                        ],
                        [
                          "Parts Category",
                          [part.partCategory, part.partSubcategory]
                            .filter(Boolean)
                            .join(" · ") || "Lighting · Head Light"
                        ]
                      ].map(([label, value]) => (
                        <tr key={label}>
                          <th
                            scope="row"
                            className="w-2/5 bg-slate-50 px-4 py-3 font-semibold text-slate-700"
                          >
                            {label}
                          </th>
                          <td className="px-4 py-3 text-slate-600">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : activeDetailTab === "description" ? (
                <div className="space-y-4 text-sm leading-7 text-slate-600">
                  <p>
                    The H4 Original Headlight Bulb is designed to provide
                    reliable illumination and clear visibility for vehicle
                    drivers. Its dual-filament design supports both high-beam
                    and low-beam lighting functions.
                  </p>
                  <p>
                    Manufactured to meet automotive lighting requirements, this
                    bulb offers consistent performance and dependable operation.
                    It is suitable as a replacement component for compatible
                    vehicle applications.
                  </p>
                  <p>
                    Bajrang Auto Part helps automotive importers, wholesalers,
                    and distributors source H4 headlight bulbs with bulk supply
                    options and international export support. Always verify
                    vehicle compatibility before ordering.
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                    <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                      <tbody className="divide-y divide-slate-200">
                        {[
                          ["Product Name", part.partName],
                          ["Part Number", part.partNo || "09471M12060"],
                          [
                            "Alternate Part Number",
                            part.alternatePartNo || "09471M12061"
                          ],
                          ["OEM No.", part.oemNo || "09471M12060"]
                        ].map(([label, value]) => (
                          <tr key={label}>
                            <th
                              scope="row"
                              className="w-2/5 bg-slate-50 px-4 py-3 font-semibold text-slate-700"
                            >
                              {label}
                            </th>
                            <td className="px-4 py-3 text-slate-600">
                              {value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead className="bg-slate-50 text-slate-700">
                      <tr>
                        {[
                          "Model",
                          "Variant",
                        ].map((label) => (
                          <th
                            key={label}
                            scope="col"
                            className="border-b border-slate-200 px-4 py-3 font-semibold"
                          >
                            {label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-600">
                      {part.compatibleModels?.map((model) => (
                        <tr key={model.id}>
                          <td className="px-4 py-3 whitespace-nowrap">
                            {model.name || vehicle}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            {model.variant || "Compatible variant"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={addToCart}
                className="bg-primary inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-bold text-white hover:bg-blue-800"
              >
                <ShoppingCart className="size-4" />
                Add to Quote
              </button>
              <div
                className="flex flex-wrap items-center gap-2"
                aria-label="Share this part"
              >
                <span className="mr-1 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600">
                  <Share2 aria-hidden="true" className="size-4" /> Share
                </span>
                {(
                  [
                    ["facebook", "Facebook", FaFacebookF],
                    ["instagram", "Instagram", FaInstagram],
                    ["linkedin", "LinkedIn", FaLinkedinIn],
                    ["email", "Email", Mail],
                    ["whatsapp", "WhatsApp", FaWhatsapp]
                  ] as const
                ).map(([platform, label, Icon]) => (
                  <button
                    key={platform}
                    type="button"
                    onClick={() => sharePart(platform)}
                    aria-label={`Share on ${label}`}
                    title={label}
                    className="hover:border-primary hover:text-primary focus-visible:outline-primary grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            {/* <section className="border-primary min-w-0 overflow-hidden rounded-2xl border bg-white">
              <div className="border-primary bg-primary flex items-center justify-between border-b px-5 py-5 text-white sm:px-7">
                <div>
                  <h1 className="text-[30px] font-semibold">{part.partNo}</h1>
                </div>
                <button
                  type="button"
                  onClick={addToCart}
                  className="text-primary inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold hover:bg-black hover:text-white"
                >
                  <ShoppingCart className="size-4" />
                  Add to Quote
                </button>
               </div>
              <div className="bg-primary/15 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-7">
                <span className="text-sm font-semibold text-black">
                  {brand} {vehicle}
                </span>
                <span className="rounded-md bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                  {part.partCategory ?? "Spare part"}
                </span>
              </div>
              <div className="p-5 sm:p-7">
                <div className="grid gap-3 border-b border-slate-100 px-0 py-1 sm:grid-cols-1">
                  <p className="text-lg font-semibold text-black">
                    {part.partName}
                  </p>
                  <div
                    className="product_desc text-sm leading-6 text-slate-600"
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
                  Add to Quote
                </button>
              </div>
            </section> */}
            <section className="mt-10">
              <div className="mb-4 flex items-end justify-between gap-3">
                <div>
                  <h2 className="mt-1 text-xl font-bold text-[#102b4c]">
                    Related products
                  </h2>
                </div>
              </div>
              {relatedParts.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedParts.slice(0, 6).map((relatedPart) => {
                    const image = relatedPart.media.find(
                      (media) => media.url
                    )?.url;
                    return (
                      <Link
                        key={relatedPart.id}
                        href={`/brands/${brandSlug}/vehicles/${vehicleSlug}/parts/${encodeURIComponent(relatedPart.id)}`}
                        className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(16,43,76,0.09)]"
                      >
                        <div className="flex h-48 items-center justify-center overflow-hidden bg-white p-5">
                          {image ? (
                            <img
                              src={getImageUrl(image)}
                              alt={relatedPart.partName}
                              className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <span className="text-sm font-semibold text-slate-300">
                              No image
                            </span>
                          )}
                        </div>
                        <div className="bg-primary/10 flex min-h-20 items-center justify-between gap-3 p-4">
                          <div className="min-w-0">
                            <h3 className="group-hover:text-primary truncate text-sm font-bold text-slate-800 transition">
                              {relatedPart.partName}
                            </h3>
                            <p className="mt-1 truncate text-xs text-slate-500">
                              {relatedPart.partNo ??
                                relatedPart.oemNo ??
                                "Part number unavailable"}
                            </p>
                          </div>
                          <span className="bg-primary grid size-7 shrink-0 place-items-center rounded-full text-white transition group-hover:bg-black">
                            <ChevronRight className="size-4" />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
                  No other products are currently listed for this vehicle.
                </p>
              )}
            </section>

            <section className="pt-3">
              <div className="flex items-center gap-3">
                Tags :
                <div className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-500">
                  H4 Ultra Life Headlight Bulb
                </div>
                <div className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-500">
                  H4 Night Breaker Laser Headlight Bulb
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
