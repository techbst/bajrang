import heroAssemblyParts from "@/data/catalogue/hero-assembly-parts.json";

export type AssemblyPart = {
  ref: number;
  partNumber: string;
  name: string;
  quantity: number;
  productType: string;
  details?: {
    id: string;
    oemNo: string | null;
    manufacturerNo: string | null;
    description: string | null;
    vehicleCompatibility: string | null;
    makeType: string | null;
    measurement: string | null;
    dimensions: string | null;
    upc: string | null;
    productBrand: string | null;
    category: string | null;
    subcategory: string | null;
    media: { url: string; kind: string }[];
  };
};

export type AssemblyPartsQuery = {
  brand: { slug: string; name: string };
  vehicle: { slug: string; name: string };
  assembly: { code: string; name: string };
};

export type AssemblyPartsResult = {
  parts: AssemblyPart[];
  source: "catalogue" | "demo";
};

// Route loaders share this query and response shape so an API can replace the local source.
export async function loadAssemblyParts({ brand, vehicle, assembly }: AssemblyPartsQuery): Promise<AssemblyPartsResult> {
  if (brand.slug === "hero" && assembly.code === "E-4") {
    return { parts: heroAssemblyParts.parts, source: "catalogue" };
  }

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL || process.env.SERVER_API_URL || "http://localhost:3000"}/api/v1/catalog?brand=${encodeURIComponent(brand.name)}&model=${encodeURIComponent(vehicle.name)}`,
      { cache: "no-store" }
    );
    if (response.ok) {
      const payload = await response.json() as { ok: boolean; data?: { items: Array<Record<string, unknown>> } };
      const databaseParts = payload.data?.items ?? [];
      if (databaseParts.length > 0) {
        return {
          source: "catalogue",
          parts: databaseParts.map((item, index) => ({
            ref: index + 1,
            partNumber: String(item.partNo || item.oemNo || item.id),
            name: String(item.partName || "Unnamed part"),
            quantity: 1,
            productType: String(item.makeType || "OEM").toUpperCase(),
            details: {
              id: String(item.id),
              oemNo: item.oemNo as string | null,
              manufacturerNo: item.manufacturerNo as string | null,
              description: item.partDescription as string | null,
              vehicleCompatibility: item.vehicleCompatibility as string | null,
              makeType: item.makeType as string | null,
              measurement: item.partMeasurement as string | null,
              dimensions: [item.boxLengthCm, item.boxWidthCm, item.boxHeightCm].every(Boolean) ? `${item.boxLengthCm} × ${item.boxWidthCm} × ${item.boxHeightCm} cm` : null,
              upc: item.upc as string | null,
              productBrand: item.productBrand as string | null,
              category: item.partCategory as string | null,
              subcategory: item.partSubcategory as string | null,
              media: (item.media as { url: string; kind: string }[] | undefined) ?? []
            }
          }))
        };
      }
    }
  } catch {
    // Keep catalogue pages usable when the API is unavailable during development.
  }

  return { parts: [], source: "catalogue" };
}
