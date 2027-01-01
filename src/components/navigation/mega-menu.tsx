"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import {
  brandGroups,
  getAssemblyMenuLinks,
  megaMenuConfig
} from "./navigation-data";
import { useEffect, useState } from "react";
import type { ApiVehicleBrand } from "@/lib/api/catalogue";

const partCategories = [
  "Body",
  "Engine",
  "Suspension",
  "Brakes",
  "Electrical",
  "Filters"
];

export function MegaMenu({
  onNavigate,
  onMouseEnter,
  onMouseLeave
}: {
  onNavigate: () => void;
  onMouseEnter?: () => void;
  onMouseLeave: () => void;
}) {
  const [activeKey, setActiveKey] = useState("car");
  const activeVehicle =
    megaMenuConfig.find((item) => item.key === activeKey) ?? megaMenuConfig[0];
  const [apiBrands, setApiBrands] = useState<ApiVehicleBrand[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    setApiBrands([]);

    fetch(`/api/mega-menu-brands?category=${activeVehicle.category}`, {
      signal: controller.signal,
      cache: "no-store"
    })
      .then((response) => (response.ok ? response.json() : { brands: [] }))
      .then((result: { brands?: ApiVehicleBrand[] }) =>
        setApiBrands(result.brands ?? [])
      )
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError")
          return;
        setApiBrands([]);
      });

    return () => controller.abort();
  }, [activeVehicle.category]);

  const fallbackBrands = brandGroups[activeVehicle.key] ?? [];
  const brands = apiBrands.map((brand) => ({
    name: brand.name,
    slug: brand.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
    short:
      brand.imageUrl ??
      fallbackBrands.find(
        (item) => item.name.toLowerCase() === brand.name.toLowerCase()
      )?.short ??
      "/img/brands/our-term-1.webp"
  }));
  return (
    <motion.div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="absolute top-full right-0 left-0 z-50 hidden rounded-b-xl border-t border-slate-100 bg-white shadow-[0_20px_45px_rgba(15,23,42,0.12)] xl:block"
    >
      <div className="mx-auto grid max-w-[1920px] px-0 py-0 lg:grid-cols-[250px_1fr] lg:px-0">
        <div className="border-r border-slate-100">
          <div className="bg-primary p-6">
            <span className="text-[13px] font-bold tracking-wide text-[#fff]">
              Explore Parts by Vehicle Type
            </span>
            <div className="mt-3 space-y-1">
              {megaMenuConfig.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onMouseEnter={() => setActiveKey(item.key)}
                  onClick={onNavigate}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold ${activeKey === item.key ? "text-primary bg-[#fff]" : "text-white hover:bg-slate-100"}`}
                >
                  {item.label}
                  <ChevronRight className="size-4" />
                </Link>
              ))}
            </div>
          </div>
          {/* <div className="my-5 border-t border-slate-200" /> */}
          <div className="px-4 py-6">
            <p className="px-3 text-[13px] font-bold tracking-wide text-slate-500">
              Expore Parts by categories
            </p>
            <div className="mt-2 space-y-1">
              {partCategories.map((part) => (
                <Link
                  key={part}
                  href={`${activeVehicle.href}&part=${part.toLowerCase()}`}
                  onClick={onNavigate}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0760BC]"
                >
                  {part}
                  <ChevronRight className="size-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-primary/5 px-8 py-8">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold text-[#0760BC] uppercase">
                {activeVehicle.label}
              </p>
              <h3 className="mt-1 text-xl font-semibold text-slate-900">
                Shop by brand
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {activeVehicle.description}
              </p>
            </div>
            <Link
              href={activeVehicle.href}
              onClick={onNavigate}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#0760BC]"
            >
              Explore catalog <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {brands.map((brand) => (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                onClick={onNavigate}
                className="group flex flex-col items-center justify-between gap-0 overflow-hidden rounded-2xl border border-slate-200 bg-white align-middle transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-[#0760BC] hover:shadow-[0_20px_45px_rgba(7,96,188,0.12)] focus-visible:ring-2 focus-visible:ring-[#0760BC] focus-visible:outline-none"
              >
                <span className="relative my-6 block h-14 w-[100px]">
                  <Image
                    src={brand.short}
                    alt=""
                    fill
                    sizes="100px"
                    className="object-contain"
                  />
                </span>
                <span className="text-secondary-foreground block w-full bg-slate-200 px-[2px] py-2 text-center text-[11px] font-semibold uppercase group-hover:bg-[#0760BC] group-hover:text-white">
                  {brand.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
