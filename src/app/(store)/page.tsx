"use client";

import { About } from "@/components/home/about";
import Category from "@/components/home/category";
import { Hero } from "@/components/home/hero";
import ShopByBrand from "@/components/home/shop-by-brand";
import { TrustedSupplier } from "@/components/home/trusted-supplier";
import { AftermarketPartners } from "@/components/home/aftermarket-partners";
import { WhyChoose } from "@/components/home/why-choose";
import { Operations } from "@/components/home/operations";
import { Certifications } from "@/components/home/certifications";
import { Testimonials } from "@/components/home/testimonials";
import { HomepageContentProvider } from "@/components/home/homepage-content";

export default function HomePage() {
  return (
    <HomepageContentProvider>
      <Hero />
      <Certifications />
      <About />
      <Category />
      {/* <ProductCategories /> */}
      <ShopByBrand />
      <TrustedSupplier />
      <AftermarketPartners />
      <WhyChoose />
      {/* <CargoBanner /> */}
      {/* <ExportProcess /> */}
      <Operations />
      
      <Testimonials />
      {/* <QuoteRequest /> */}
    </HomepageContentProvider>
  );
}
