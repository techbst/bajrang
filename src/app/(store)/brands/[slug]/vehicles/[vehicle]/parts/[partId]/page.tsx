import { notFound } from "next/navigation";
import { VehiclePartDetail } from "@/components/catalogue/vehicle-part-detail";
import {
  getCatalogueBrands,
  getCatalogueModels,
  getCatalogueParts
} from "@/lib/api/catalogue";
const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export default async function VehiclePartPage({
  params
}: {
  params: Promise<{ slug: string; vehicle: string; partId: string }>;
}) {
  const { slug, vehicle, partId } = await params;
  const brand = (await getCatalogueBrands("all")).find(
    (item) => slugify(item.name) === slug
  );
  if (!brand) notFound();
  const model = (await getCatalogueModels(brand.id)).find(
    (item) =>
      slugify(item.name) === vehicle ||
      (item.variant && slugify(item.variant) === vehicle)
  );
  if (!model) notFound();
  const parts = await getCatalogueParts(model.id);
  const part = parts.find(
    (item) => item.id === decodeURIComponent(partId)
  );
  if (!part) notFound();
  return (
    <VehiclePartDetail
      brand={brand.name}
      brandSlug={slug}
      vehicle={model.variant || model.name}
      vehicleSlug={vehicle}
      part={part}
      relatedParts={parts.filter((item) => item.id !== part.id)}
    />
  );
}
