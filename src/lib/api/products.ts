import { z } from "zod";
import { apiClient } from "./client";
import type { Product } from "@/types/ecommerce";
import { searchCatalogueParts } from "./catalogue-client";
import { slugifyCatalogueName } from "@/lib/catalogue-slugs";

export const productQuerySchema = z.object({
  category: z.string().optional(),
  search: z.string().optional(),
  page: z.number().int().positive().default(1)
});

export type ProductQuery = z.infer<typeof productQuerySchema>;

export async function getProducts(
  query: Partial<ProductQuery> = {},
  options: { signal?: AbortSignal } = {}
) {
  try {
    return await apiClient.get<Product[]>("/products", { query, signal: options.signal });
  } catch (error) {
    if (options.signal?.aborted) throw error;
    const parts = await searchCatalogueParts(query.search ?? "", { signal: options.signal });
    return parts.map((part) => ({
      id: part.id,
      slug: part.vehicleBrand && (part.vehicleModelVariant || part.vehicleModel)
        ? `/brands/${slugifyCatalogueName(part.vehicleBrand)}/vehicles/${slugifyCatalogueName(String(part.vehicleModelVariant || part.vehicleModel))}/parts/${encodeURIComponent(part.id)}`
        : part.id,
      name: part.partName,
      description: part.partDescription ?? "",
      status: "active" as const,
      price: { amount: 0, currency: "INR" as const },
      images: (part.media ?? []).filter((media) => media.kind === "image").map((media) => ({ url: media.url, alt: part.partName, width: 0, height: 0 })),
      categoryIds: [part.partCategory ?? ""].filter(Boolean),
      brand: part.productBrand ? { id: part.productBrandId ?? part.productBrand, slug: part.productBrand.toLowerCase().replace(/[^a-z0-9]+/g, "-"), name: part.productBrand } : undefined,
      variants: [{ id: part.id, sku: part.partNo ?? part.oemNo ?? "", name: part.partName, price: { amount: 0, currency: "INR" as const }, attributes: [
        { name: "Vehicle Brand", value: part.vehicleBrand ?? "" },
        { name: "Vehicle Model", value: part.vehicleModel ?? "" },
        { name: "Make Type", value: part.makeType ?? "" }
      ].filter(({ value }) => Boolean(value)), inventory: { quantity: 0, isAvailable: true } }],
      inventory: { sku: part.partNo ?? part.oemNo ?? undefined, quantity: 0, isAvailable: true }
    }));
  }
}

export async function getProduct(slug: string) {
  return apiClient.get<Product>(`/products/${encodeURIComponent(slug)}`);
}
