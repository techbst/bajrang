import { serverApiClient } from "@/lib/api/server";

export type ApiVehicleBrand = {
  id: string;
  name: string;
  variant: string;
  imageUrl: string | null;
  kind: "vehicle";
  vehicleType: "four_w" | "two_w" | "hcv";
  modelCount: number;
  listingCount: number;
};

export type ApiPartnerBrand = {
  id: string;
  name: string;
  imageUrl: string | null;
  vehicleType: "four_w" | "two_w" | "hcv";
  kind?: string;
  listingCount: number;
};

export type ApiVehicleModel = {
  id: string;
  name: string;
  variant: string;
  brandId: string;
  brandName: string;
  listingCount: number;
  imageUrl: string | null;
};

export type ApiCataloguePart = {
  id: string;
  partName: string;
  partNo: string | null;
  alternatePartNo?: string | null;
  oemNo: string | null;
  manufacturerNo?: string | null;
  partDescription: string | null;
  partSpecification?: string | null;
  tags?: string[];
  netWeight?: string | number | null;
  grossWeight?: string | number | null;
  vehicleBrand: string | null;
  vehicleModel: string | null;
  vehicleModelVariant?: string | null;
  partCategory: string | null;
  partSubcategory: string | null;
  vehicleCompatibility?: string | null;
  vehicleBrandId?: string | null;
  vehicleModelId?: string | null;
  partSubcategoryId?: string | null;
  productBrandId?: string | null;
  partCategoryId?: string | null;
  productBrand?: string | null;
  makeType?: string | null;
  partMeasurement?: string | null;
  partWeight?: string | number | null;
  boxWeight?: string | number | null;
  boxLengthCm?: string | number | null;
  boxWidthCm?: string | number | null;
  boxHeightCm?: string | number | null;
  brandCategory?: string | null;
  createdAt?: string | null;
  media: Array<{ url: string; kind: string }>;
};

export type ApiPartCategory = {
  id: string;
  name: string;
  listingCount: number;
  subcategories: Array<{ id: string; name: string; listingCount: number }>;
};

type ApiResponse<T> = { ok: true; data: T };

export function catalogueBrandType(category: string) {
  return category === "car" ? "4w" : category === "truck" ? "hcv" : "2w";
}

export async function getCatalogueBrands(category: string) {
  const query =
    category === "all" ? undefined : { type: catalogueBrandType(category) };
  const response = await serverApiClient.get<
    ApiResponse<{ items: ApiVehicleBrand[] }>
  >("/api/v1/brands", {
    query
  });
  return response.data.items;
}

export async function getHomepageBrands() {
  const response = await serverApiClient.get<
    ApiResponse<{ items: ApiPartnerBrand[] }>
  >("/api/v1/brands");
  return response.data.items;
}

export async function getHomepageBrandIdsByMakeType() {
  const result: Record<"genuine" | "aftermarket", string[]> = {
    genuine: [],
    aftermarket: []
  };

  await Promise.all((Object.keys(result) as Array<keyof typeof result>).map(async (makeType) => {
    const ids = new Set<string>();
    let page = 1;
    let pageCount = 1;

    do {
      const response = await serverApiClient.get<{
        data: { items: ApiCataloguePart[] };
        pagination?: { pageCount?: number; total?: number };
        meta?: { pagination?: { pageCount?: number } };
      }>("/api/v1/catalog", { query: { makeType, page, limit: 100 } });
      for (const part of response.data.items) {
        // The catalog endpoint may ignore or normalize the makeType query,
        // so only include records whose returned makeType matches this section.
        if (part.makeType?.trim().toLowerCase() === makeType && part.vehicleBrandId) {
          ids.add(part.vehicleBrandId);
        }
      }
      pageCount = response.pagination?.pageCount ?? response.meta?.pagination?.pageCount ?? page;
      page += 1;
    } while (page <= pageCount);

    result[makeType] = [...ids];
  }));

  return result;
}

export async function getCatalogueModels(brandId: string) {
  const response = await serverApiClient.get<
    ApiResponse<{ items: ApiVehicleModel[] }>
  >("/api/v1/models", {
    query: { brandId }
  });
  return response.data.items;
}

export async function getCatalogueParts(modelId: string) {
  const response = await serverApiClient.get<ApiResponse<{ items: ApiCataloguePart[] }>>(
    "/api/v1/catalog",
    { query: { modelId } }
  );
  return response.data.items;
}

export async function getCataloguePartCategories() {
  const response = await serverApiClient.get<ApiResponse<{ items: ApiPartCategory[] }>>(
    "/api/v1/categories"
  );
  return response.data.items;
}
