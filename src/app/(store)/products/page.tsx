import { Suspense } from "react";
import { ProductsListing } from "@/components/product/products-listing";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Automotive Spare Parts",
  description: "Browse genuine, OEM and aftermarket automotive spare parts.",
  path: "/products"
});

export default function ProductsPage() {
  return <Suspense fallback={<div className="container py-20 text-center text-sm text-slate-500">Loading products…</div>}><ProductsListing /></Suspense>;
}
