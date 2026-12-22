import { NextRequest, NextResponse } from "next/server";
import { serverApiClient } from "@/lib/api/server";
import type { ApiCataloguePart, ApiPartCategory, ApiVehicleBrand, ApiVehicleModel } from "@/lib/api/catalogue";

type ApiEnvelope<T> = { data?: T; pagination?: { total?: number; page?: number; pageCount?: number }; meta?: { pagination?: { total?: number; pageCount?: number } } };
type ListData<T> = { items?: T[]; total?: number; pagination?: { total?: number; pageCount?: number } };

function items<T>(response: ApiEnvelope<ListData<T>>): T[] {
  return response.data?.items ?? [];
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  if (params.get("options") === "1") {
    try {
      const taxonomy = await serverApiClient.get<{ data?: Record<string, unknown> }>("/api/v1/taxonomy");
        const models = params.get("vehicleBrand")
          ? await serverApiClient.get<ApiEnvelope<ListData<ApiVehicleModel>>>("/api/v1/models", { query: { brandId: params.get("vehicleBrand")! } }).catch(() => null)
          : null;
        return NextResponse.json({ taxonomy: taxonomy.data ?? taxonomy, models: models ? items(models) : [] });
    } catch {
      try {
        const [categories, brands, productBrands] = await Promise.all([
          serverApiClient.get<ApiEnvelope<ListData<ApiPartCategory>>>("/api/v1/categories"),
          serverApiClient.get<ApiEnvelope<ListData<ApiVehicleBrand>>>("/api/v1/brands"),
          serverApiClient.get<ApiEnvelope<ListData<{ id: string; name: string; listingCount?: number }>>>("/api/v1/product-brands")
        ]);
        const models = params.get("vehicleBrand")
          ? await serverApiClient.get<ApiEnvelope<ListData<ApiVehicleModel>>>("/api/v1/models", { query: { brandId: params.get("vehicleBrand")! } }).catch(() => null)
          : null;
        return NextResponse.json({ taxonomy: { categories: items(categories), vehicleBrands: items(brands), productBrands: items(productBrands) }, models: models ? items(models) : [] });
      } catch {
        return NextResponse.json({ error: "Could not load product filters." }, { status: 502 });
      }
    }
  }
  try {
    const response = await serverApiClient.get<ApiEnvelope<ListData<ApiCataloguePart>>>("/api/v1/catalog", {
      query: { q: params.get("q") || undefined }
    });
    const catalogItems = items(response);
    return NextResponse.json({ items: catalogItems, total: catalogItems.length });
  } catch {
    return NextResponse.json({ error: "Could not load products." }, { status: 502 });
  }
}
