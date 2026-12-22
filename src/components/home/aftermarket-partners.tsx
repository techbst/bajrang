"use client";

import { useState } from "react";
import Link from "next/link";
import { Bike, CarFront, Truck } from "lucide-react";
import { ArrowRightIcon } from "lucide-react";
import Heading from "@/components/ui/heading";
import { aftermarketPartnersData } from "@/data/home/aftermarket-partners";
import { aftermarketSlug } from "@/lib/catalogue-slugs";
import type { ApiPartnerBrand } from "@/lib/api/catalogue";
import { useHomepageContent } from "./homepage-content";
import { Button } from "../ui/button";

const vehicleIcons = {
  car: CarFront,
  bike: Bike,
  truck: Truck,
};

export function AftermarketPartners({ brands: apiBrands, aftermarketBrandIds, limit, showViewAll = false, initialVehicleType }: { brands: ApiPartnerBrand[]; aftermarketBrandIds: string[]; limit?: number; showViewAll?: boolean; initialVehicleType?: string | null }) {
  const editable = useHomepageContent("aftermarketPartners", null) as any;
  const { title, subtitle, vehicleTypes, partners } = { ...aftermarketPartnersData, ...(editable ? { title: editable.heading, subtitle: editable.subheading } : {}) };
  const [activeVehicleType, setActiveVehicleType] = useState(() => Math.max(0, vehicleTypes.findIndex((type) => type.id === initialVehicleType)));
  const activeVehicle = vehicleTypes[activeVehicleType];
  const typeMap: Record<string, string> = { cars: "four_w", motorcycles: "two_w", tractors: "hcv" };
  const aftermarketIds = new Set(aftermarketBrandIds);
  const activePartners = apiBrands.filter((brand) => aftermarketIds.has(brand.id) && brand.vehicleType === typeMap[activeVehicle.id]).map((brand) => ({
    name: brand.name,
    vehicleType: activeVehicle.id,
    logo: brand.imageUrl ? (brand.imageUrl.startsWith("http") ? brand.imageUrl : `${process.env.NEXT_PUBLIC_BACKEND_URL || "https://bajrang.teamwebdevelopers.com"}${brand.imageUrl}`) : null,
    parts: brand.listingCount
  }));
  const visiblePartners = limit ? activePartners.slice(0, limit) : activePartners;

  return (
    <section id="aftermarket" className="relative bg-primary/5 py-20" aria-labelledby="aftermarket-partners-title">
      <div className="container">
        <div id="aftermarket-partners-title">
          <Heading
            eyebrow="Partner Network"
            title={title}
            subtitle={subtitle}
          />
        </div>

        <div className="mx-auto mb-7 grid max-w-4xl overflow-hidden rounded-lg border border-border sm:grid-cols-3" role="tablist" aria-label="Vehicle type">
          {vehicleTypes.map((vehicleType, index) => {
            const Icon = vehicleIcons[vehicleType.icon as keyof typeof vehicleIcons];
            const isActive = index === activeVehicleType;

            return (
              <button
                key={vehicleType.id}
                type="button"
                role="tab"
                id={`aftermarket-tab-${vehicleType.id}`}
                aria-selected={isActive}
                aria-controls="aftermarket-partner-list"
                onClick={() => setActiveVehicleType(index)}
                className={`flex items-center justify-center gap-2 whitespace-nowrap border-b border-border px-2 py-4 text-xs font-semibold uppercase transition-colors sm:gap-3 sm:text-sm sm:border-r sm:border-b-0 last:border-0 cursor-pointer ${isActive ? "bg-(--primary) text-primary-foreground" : "bg-card text-foreground hover:bg-primary/5"}`}
              >
                <Icon className="size-5" aria-hidden="true" />
                {vehicleType.label}
              </button>
            );
          })}
        </div>

        <ul
          id="aftermarket-partner-list"
          role="tabpanel"
          aria-labelledby={`aftermarket-tab-${activeVehicle.id}`}
          className="flex flex-wrap justify-center gap-4"
        >
          {visiblePartners.map((partner) => (
            <li
              key={partner.name}
              className="group min-h-30 w-[calc(50%-8px)] rounded-lg border border-border bg-card px-0 transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_45px_rgba(7,96,188,0.12)] focus-within:border-primary/40 focus-within:ring-2 focus-within:ring-primary/20 sm:w-[calc(33.333%-11px)] lg:w-[calc(16.666%-14px)]"
            >
              <Link href={`/brands/${aftermarketSlug(partner.name, partner.vehicleType)}`} aria-label={`Browse ${partner.name} parts`} className="flex min-h-30 flex-col rounded-lg pt-5 focus-visible:outline-none">
                <div className="relative mx-auto h-20 w-full max-w-32 sm:h-20 flex items-center justify-center">
                  {partner.logo ? <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    className="inset-0 object-contain max-h-17"
                  /> : <span className="text-center text-xl font-bold text-primary">{partner.name}</span>}
                </div>
                <div className="mt-5 flex items-center justify-center gap-3 bg-primary/5 py-2 text-center text-sm text-muted-foreground transition-colors group-hover:bg-primary/10">
                  <span>
                    <strong className="font-semibold text-primary">{partner.parts}</strong> Spare Parts
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {showViewAll ? <div className="mt-9 flex justify-center">
          <Button asChild>
            <Link href={`/brands?section=aftermarket&vehicle=${activeVehicle.id}#aftermarket`}>View All Brands <ArrowRightIcon className="size-4" /></Link>
          </Button>
        </div> : null}
      </div>
    </section>
  );
}
