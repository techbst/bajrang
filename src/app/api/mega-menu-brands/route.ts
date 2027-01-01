import { NextResponse } from "next/server";
import { serverApiClient } from "@/lib/api/server";
import type { ApiVehicleBrand } from "@/lib/api/catalogue";

const TYPE_MAP: Record<string, "4w" | "2w" | "hcv"> = {
  car: "4w",
  motorcycle: "2w",
  truck: "hcv"
};

export async function GET(request: Request) {
  const category = new URL(request.url).searchParams.get("category") ?? "car";
  const type = TYPE_MAP[category];

  if (!type) {
    return NextResponse.json({ brands: [] }, { status: 400 });
  }

  try {
    const response = await serverApiClient.get<{ ok: true; data: { items: ApiVehicleBrand[] } }>(
      "/api/v1/brands",
      { query: { type, limit: 12 } }
    );

    return NextResponse.json({ brands: response.data.items.slice(0, 12) });
  } catch {
    return NextResponse.json({ brands: [] }, { status: 200 });
  }
}
