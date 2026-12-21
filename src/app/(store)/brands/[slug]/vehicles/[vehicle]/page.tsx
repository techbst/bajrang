import { notFound } from "next/navigation";
import { VehicleCatalogue } from "@/components/catalogue/vehicle-catalogue";
import {
  getCatalogueBrands,
  getCatalogueModels,
  getCataloguePartCategories,
  getCatalogueParts
} from "@/lib/api/catalogue";
import { getCatalogueBrand } from "@/lib/catalogue-data";

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default async function VehiclePage({
  params
  ,searchParams
}: {
  params: Promise<{ slug: string; vehicle: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const [{ slug, vehicle: vehicleSlug }, { category: selectedCategory }] = await Promise.all([params, searchParams]);
  const apiBrand = (await getCatalogueBrands("all")).find(
    (item) => slugify(item.name) === slug
  );
  const brand = apiBrand
    ? {
        name: apiBrand.name,
        slug,
        parts: apiBrand.listingCount,
        vehicleType:
          apiBrand.vehicleType === "four_w"
            ? "four-wheeler"
            : apiBrand.vehicleType === "two_w"
              ? "two-wheeler"
              : "hvc-wheeler",
        logo: apiBrand.imageUrl ?? ""
      }
    : getCatalogueBrand(slug);
  if (!brand || !apiBrand) notFound();

  const models = await getCatalogueModels(apiBrand.id);
  const model = models.find(
    (item) =>
      slugify(item.name) === vehicleSlug ||
      (item.variant && slugify(item.variant) === vehicleSlug)
  );
  if (!model) notFound();
  const [parts, partCategories] = await Promise.all([
    getCatalogueParts(model.id),
    getCataloguePartCategories()
  ]);
  const categories = partCategories
    .filter((category) =>
      parts.some((part) => part.partCategory === category.name)
    )
    .map((category) => category.name);
  return (
    <VehicleCatalogue
      brand={brand.name}
      brandSlug={slug}
      vehicle={model.variant || model.name}
      vehicleSlug={vehicleSlug}
      parts={parts}
      categories={categories}
      initialCategory={selectedCategory}
    />
  );
}
