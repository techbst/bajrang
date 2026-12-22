import { NextResponse } from "next/server";
import { getHomepageBrandIdsByMakeType, getHomepageBrands } from "@/lib/api/catalogue";

export async function GET() {
  try {
    const brands = await getHomepageBrands();
    const brandIdsByMakeType = await getHomepageBrandIdsByMakeType();
    return NextResponse.json({ brands, brandIdsByMakeType });
  } catch {
    return NextResponse.json({ brands: [], brandIdsByMakeType: { genuine: [], aftermarket: [] } }, { status: 200 });
  }
}
