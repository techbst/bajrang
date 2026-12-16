import { CatalogueLanding } from "@/components/catalogue/catalogue-landing";
import { getCatalogueBrands } from "@/lib/api/catalogue";

export const metadata = {
  title: "Automotive Parts Catalogue | Bajrang Auto Parts",
  description:
    "Find car, motorcycle, truck, and HCV parts by brand, vehicle, part number, or name."
};

export default async function CataloguePage({
  searchParams
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category = "motorcycle" } = await searchParams;
  const brands = await getCatalogueBrands(category);
  return <CatalogueLanding category={category} apiBrands={brands} />;
}
