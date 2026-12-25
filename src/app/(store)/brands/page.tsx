"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PartsSearchHero } from "@/components/catalogue/parts-search-hero";
import ShopByBrand from "@/components/home/shop-by-brand";
import { AftermarketPartners } from "@/components/home/aftermarket-partners";
import { HomepageContentProvider } from "@/components/home/homepage-content";
import type { ApiPartnerBrand } from "@/lib/api/catalogue";

type BrandPageData = {
  brands: ApiPartnerBrand[];
  brandIdsByMakeType: { genuine: string[]; aftermarket: string[] };
};

export default function BrandsPage() {
  const searchParams = useSearchParams();
  const section = searchParams.get("section");
  const vehicle = searchParams.get("vehicle");
  const [data, setData] = useState<BrandPageData>({
    brands: [],
    brandIdsByMakeType: { genuine: [], aftermarket: [] }
  });

  useEffect(() => {
    fetch("/api/homepage-brands")
      .then((response) => response.json())
      .then((result) => setData(result))
      .catch(() => undefined);
  }, []);

  return (
    <HomepageContentProvider>
      {/* <PartsSearchHero /> */}
      <ShopByBrand brands={data.brands} genuineBrandIds={data.brandIdsByMakeType.genuine} showViewAll={false} initialVehicleType={section === "oem" ? vehicle : null} />
      <AftermarketPartners brands={data.brands} aftermarketBrandIds={data.brandIdsByMakeType.aftermarket} initialVehicleType={section === "aftermarket" ? vehicle : null} />
    </HomepageContentProvider>
  );
}
