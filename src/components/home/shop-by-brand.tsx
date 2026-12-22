"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, Bike, CarFront, Truck } from "lucide-react";
import Heading from "@/components/ui/heading";
import { shopByBrandData } from "@/data/home/shop-by-brand";
import type { ApiPartnerBrand } from "@/lib/api/catalogue";
import { Button } from "../ui/button";
import { useHomepageContent } from "./homepage-content";

const vehicleIcons = {
  car: CarFront,
  bike: Bike,
  truck: Truck,
};

export default function ShopByBrand({ brands: apiBrands, genuineBrandIds, limit, showViewAll = true, initialVehicleType }: { brands: ApiPartnerBrand[]; genuineBrandIds: string[]; limit?: number; showViewAll?: boolean; initialVehicleType?: string | null }) {
  const editable = useHomepageContent("shopByBrand", null) as any;
  const { eyebrow, title, subtitle, vehicleTypes, brands, viewAllHref } = { ...shopByBrandData, ...(editable ? { eyebrow: editable.eyebrow, title: editable.heading, subtitle: editable.subheading } : {}) };
  const [activeVehicleType, setActiveVehicleType] = useState(() => Math.max(0, vehicleTypes.findIndex((type) => type.id === initialVehicleType)));
  const activeVehicle = vehicleTypes[activeVehicleType];
  const typeMap: Record<string, string> = { "four-wheeler": "four_w", "two-wheeler": "two_w", "hvc-wheeler": "hcv" };
  const genuineIds = new Set(genuineBrandIds);
  const activeBrands = apiBrands.filter((brand) => genuineIds.has(brand.id) && brand.vehicleType === typeMap[activeVehicle.id]).map((brand) => ({
    name: brand.name,
    logo: brand.imageUrl ? (brand.imageUrl.startsWith("http") ? brand.imageUrl : `${process.env.NEXT_PUBLIC_BACKEND_URL || "https://bajrang.teamwebdevelopers.com"}${brand.imageUrl}`) : null,
    parts: brand.listingCount,
    href: `/brands/${brand.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`
  }));
  const visibleBrands = limit ? activeBrands.slice(0, limit) : activeBrands;

  return (
    <section id="oem" className="relative py-20" aria-labelledby="shop-by-brand-title">
      <div className="container">
        <Heading eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <div className="mb-7 grid max-w-2xl mx-auto overflow-hidden rounded-lg border border-border sm:grid-cols-3" role="tablist" aria-label="Vehicle type">
          {vehicleTypes.map((vehicleType, index) => {
            const Icon = vehicleIcons[vehicleType.icon as keyof typeof vehicleIcons];
            const isActive = index === activeVehicleType;

            return (
              <button
                key={vehicleType.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveVehicleType(index)}
                className={`flex items-center justify-center gap-3 border-b border-border py-4 px-2 text-sm font-semibold uppercase transition-colors sm:border-r sm:border-b-0 last:border-0 cursor-pointer ${isActive ? "bg-(--primary) text-primary-foreground" : "bg-card text-foreground hover:bg-primary/5"
                  }`}
              >
                <Icon className="size-5" aria-hidden="true" />
                {vehicleType.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-4 four-wheeler">
          {visibleBrands.map((brand) => (
            <Link
              key={brand.name}
              href={brand.href}
              className="group flex min-h-32 w-[calc(50%-8px)] flex-col rounded-lg border border-border bg-card pt-5 px-0 transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_45px_rgba(7,96,188,0.12)] sm:w-[calc(33.333%-11px)] lg:w-[calc(16.666%-14px)]"
            >
              <div className="relative mx-auto h-20 w-full max-w-26 flex items-center justify-center">
                {typeof brand.logo === "string" && brand.logo.trim() ? (
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    className="inset-0 object-contain max-h-17"
                  />
                ) : (
                  <span className="grid size-full place-items-center text-center text-xl font-bold text-primary">
                    {brand.name}
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-center justify-center gap-3 py-3 text-sm text-muted-foreground text-center bg-primary/5">
                <span>
                  <strong className="font-semibold text-primary">
                    {brand.parts}
                  </strong>{" "}
                  Spare Parts
                </span>
              </div>
            </Link>
          ))}
        </div>

        {showViewAll ? <div className="mt-9 flex justify-center">
          <Button
            asChild
          >
            <Link href={`/brands?section=oem&vehicle=${activeVehicle.id}#oem`}>
              View All Brands <ArrowRightIcon className="size-4" />
            </Link>
          </Button>
        </div> : null}
      </div>
      {/* <img src="/img/home/left.webp" alt="" className="absolute bottom-0 left-0 pointer-events-none select-none max-w-[280px] -z-1" /> */}
    </section>
  );
}
