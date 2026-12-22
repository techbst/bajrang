"use client";

import { About } from "@/components/home/about";
import Category from "@/components/home/category";
import { Hero } from "@/components/home/hero";
import { TrustedSupplier } from "@/components/home/trusted-supplier";
import { WhyChoose } from "@/components/home/why-choose";
import { Operations } from "@/components/home/operations";
import { Certifications } from "@/components/home/certifications";
import { Testimonials } from "@/components/home/testimonials";
import { HomepageContentProvider } from "@/components/home/homepage-content";
import { useEffect, useState } from "react";
import ShopByBrand from "@/components/home/shop-by-brand";
import { AftermarketPartners } from "@/components/home/aftermarket-partners";
import type { ApiPartnerBrand } from "@/lib/api/catalogue";

type HomepageBrandData = {
  brands: ApiPartnerBrand[];
  brandIdsByMakeType: { genuine: string[]; aftermarket: string[] };
};

export default function HomePage() {
  const [catalogue, setCatalogue] = useState<HomepageBrandData>({ brands: [], brandIdsByMakeType: { genuine: [], aftermarket: [] } });
  useEffect(() => {
    fetch("/api/homepage-brands")
      .then((response) => response.json())
      .then((data) => setCatalogue(data))
      .catch(() => undefined);
  }, []);

  return (
    <HomepageContentProvider>
      <Hero />
      <Certifications />
      <About />
      <Category />
      {/* <ProductCategories /> */}
      <ShopByBrand brands={catalogue.brands} genuineBrandIds={catalogue.brandIdsByMakeType.genuine} limit={12} />
      <TrustedSupplier />
      <AftermarketPartners brands={catalogue.brands} aftermarketBrandIds={catalogue.brandIdsByMakeType.aftermarket} limit={12} showViewAll />
      <WhyChoose />
      {/* <CargoBanner /> */}
      {/* <ExportProcess /> */}
      <Operations />
      
      <Testimonials />
      {/* <QuoteRequest /> */}
    </HomepageContentProvider>
  );
}
