import { notFound } from "next/navigation";
import { BrandCatalogue } from "@/components/catalogue/brand-catalogue";
import { getCatalogueBrand } from "@/lib/catalogue-data";
import { getCatalogueBrands, getCatalogueModels } from "@/lib/api/catalogue";
import {
  assemblyCategoryForVehicleType,
  getCatalogueAssembly
} from "@/lib/catalogue-assemblies";

export default async function BrandPage({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ assembly?: string | string[] }>;
}) {
  const [{ slug }, { assembly }] = await Promise.all([params, searchParams]);
  const apiBrands = await getCatalogueBrands("all");
  const apiBrand = apiBrands.find(
    (item) =>
      item.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") === slug
  );
  const brand = apiBrand
    ? {
        name: apiBrand.name,
        parts: apiBrand.listingCount,
        vehicleType:
          apiBrand.vehicleType === "four_w"
            ? "four-wheeler"
            : apiBrand.vehicleType === "two_w"
              ? "two-wheeler"
              : "hvc-wheeler",
        logo: apiBrand.imageUrl ?? getCatalogueBrand(slug)?.logo ?? "/img/common/logo.png",
        slug
      }
    : getCatalogueBrand(slug);
  if (!brand) notFound();
  const apiModels = apiBrand ? await getCatalogueModels(apiBrand.id) : [];
  const apiCatalogueModels = apiModels.reduce<
    Array<{
      name: string;
      type: string;
      variantCount: number;
      variants: Array<{ name: string; slug: string }>;
      image?: string;
    }>
  >((models, model) => {
    const existing = models.find((item) => item.name === model.name);
    const variantName = model.variant.trim() || model.name;
    const variant = {
      name: variantName,
      slug: variantName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
    };

    if (existing) {
      if (!existing.variants.some((item) => item.name === variant.name)) {
        existing.variants.push(variant);
        existing.variantCount = existing.variants.length;
      }
      return models;
    }

    models.push({
      name: model.name,
      type:
        brand.vehicleType === "four-wheeler"
          ? "Cars"
          : brand.vehicleType === "two-wheeler"
            ? "Motorcycles"
            : "Commercial Vehicles",
      variantCount: 1,
      variants: [variant],
      image: model.imageUrl ?? undefined
    });
    return models;
  }, []);
  const catalogue = {
    vehicleGroup:
      brand.vehicleType === "four-wheeler"
        ? "Cars"
        : brand.vehicleType === "two-wheeler"
          ? "Motorcycles"
          : "Commercial Vehicles",
    modelCount: apiCatalogueModels.length,
    variantCount: apiCatalogueModels.reduce(
      (total, model) => total + model.variants.length,
      0
    ),
    fastMovingPartCount: brand.parts,
    partGroupCount: Math.max(1, apiCatalogueModels.length),
    description: `Browse ${brand.name} vehicle models and request the parts you need from our catalogue.`,
    models: apiCatalogueModels
  };
  const category = assemblyCategoryForVehicleType(brand.vehicleType);

  return (
    <BrandCatalogue
      brand={brand.name}
      brandSlug={slug}
      logo={brand.logo}
      partCount={brand.parts}
      catalogue={catalogue}
      assembly={
        typeof assembly === "string"
          ? getCatalogueAssembly(assembly, category)?.code
          : undefined
      }
      assemblyCategory={category}
    />
  );
}
