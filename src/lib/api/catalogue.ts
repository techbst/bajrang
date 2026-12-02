import { serverApiClient } from "@/lib/api/server";

export type ApiVehicleBrand = {
  id: string;
  name: string;
  imageUrl: string | null;
  kind: "vehicle";
  vehicleType: "four_w" | "two_w" | "hcv";
  modelCount: number;
  listingCount: number;
};

export type ApiVehicleModel = {
  id: string;
  name: string;
  brandId: string;
  brandName: string;
  listingCount: number;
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

export async function getCatalogueModels(brandId: string) {
  const response = await serverApiClient.get<
    ApiResponse<{ items: ApiVehicleModel[] }>
  >("/api/v1/models", {
    query: { brandId }
  });
  return response.data.items;
}
