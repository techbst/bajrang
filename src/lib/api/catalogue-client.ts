import { apiClient } from "./client";
import type { ApiCataloguePart, ApiPartCategory, ApiVehicleBrand, ApiVehicleModel } from "./catalogue";

type ApiResponse<T> = { ok: true; data: T };

export type ApiTestimonial = {
  id: string;
  name: string;
  designation: string;
  country: string;
  description: string;
  stars: number;
  imageUrl: string | null;
  isActive: boolean;
  sortOrder: number;
};

export async function getTestimonials(signal?: AbortSignal) {
  const response = await apiClient.get<ApiResponse<{ items: ApiTestimonial[] }>>("/api/v1/testimonials", { signal });
  return response.data.items.filter((item) => item.isActive).sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function searchCatalogueParts(search: string, options: { signal?: AbortSignal } = {}) {
  const response = await apiClient.get<ApiResponse<{ items: ApiCataloguePart[] }>>(
    "/api/v1/catalog",
    { query: { search, page: 1, limit: 10 }, signal: options.signal }
  );
  return response.data.items;
}

export async function getClientCatalogueBrands(signal?: AbortSignal) {
  const response = await apiClient.get<ApiResponse<{ items: ApiVehicleBrand[] }>>("/api/v1/brands", { signal });
  return response.data.items;
}

export async function getClientCatalogueModels(brandId: string, signal?: AbortSignal) {
  const response = await apiClient.get<ApiResponse<{ items: ApiVehicleModel[] }>>("/api/v1/models", { query: { brandId }, signal });
  return response.data.items;
}

export async function getClientCatalogueCategories(signal?: AbortSignal) {
  const response = await apiClient.get<ApiResponse<{ items: ApiPartCategory[] }>>("/api/v1/categories", { signal });
  return response.data.items;
}

export async function getClientCatalogueParts(modelId: string, signal?: AbortSignal) {
  const modelIds = modelId.split(",").filter(Boolean);
  const responses = await Promise.all(modelIds.map((id) => apiClient.get<ApiResponse<{ items: ApiCataloguePart[] }>>("/api/v1/catalog", { query: { modelId: id }, signal })));
  return Array.from(new Map(responses.flatMap((response) => response.data.items).map((part) => [part.id, part])).values());
}
