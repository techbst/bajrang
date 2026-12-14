import { notFound } from "next/navigation";
import { VehicleCatalogue } from "@/components/catalogue/vehicle-catalogue";
import heroAssemblies from "@/data/catalogue/hero-assemblies.json";
import { getBrandCatalogue, getCatalogueBrand, titleFromCatalogueSlug } from "@/lib/catalogue-data";
import { assemblyCategoryForVehicleType, assemblyGroupsByCategory } from "@/lib/catalogue-assemblies";
import { loadAssemblyParts } from "@/lib/catalogue-assembly-parts";

export default async function VehiclePage({ params }: { params: Promise<{ slug: string; vehicle: string }> }) {
  const { slug, vehicle: vehicleSlug } = await params;
  const brand = getCatalogueBrand(slug);
  if (!brand) notFound();

  const source = getBrandCatalogue(slug, brand);
  const vehicle = source.models
    .flatMap((model) => [model.name, ...model.variants].map((name) => ({ name, image: model.image })))
    .find(({ name }) => slugify(name) === vehicleSlug);
  const vehicleName = vehicle?.name ?? titleFromCatalogueSlug(vehicleSlug);
  const category = assemblyCategoryForVehicleType(brand.vehicleType);
  const withPartCount = async (
    assembly: { code: string; name: string; partCount: number },
    groupName: string
  ) => {
    const { parts } = await loadAssemblyParts({ brand, vehicle: { slug: vehicleSlug, name: vehicleName }, assembly });
    const imagePart = parts
      .filter((part) => part.details?.media.some((media) => media.url))
      .map((part) => {
        const metadata = normalize([
          part.name,
          part.details?.category,
          part.details?.subcategory,
          part.details?.description
        ].filter(Boolean).join(" "));
        const assemblyName = normalize(assembly.name);
        const exactMatch = metadata.includes(normalize(assembly.code)) || metadata.includes(assemblyName);
        const groupMatch = metadata.includes(normalize(groupName));
        const nameTokens = assembly.name.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 3);
        const tokenMatches = nameTokens.filter((word) => metadata.includes(normalize(word))).length;
        return { part, score: exactMatch ? 100 : tokenMatches * 10 + (groupMatch ? 1 : 0) };
      })
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)[0]?.part;

    return {
      ...assembly,
      partCount: parts.length,
      image: imagePart?.details?.media.find((media) => media.url)?.url
    };
  };
  const groups = await Promise.all(assemblyGroupsByCategory[category].map(async (group) => ({
    name: group.name,
    assemblies: await Promise.all(group.assemblies.map((assembly) => withPartCount(assembly, group.name)))
  })));
  const kits = category === "motorcycle"
    ? await Promise.all(heroAssemblies.kits.map((kit) => withPartCount(kit, "Kits")))
    : [];
  const vehicleCatalogue = {
    groups,
    partCount: slug === "hero" ? heroAssemblies.partCount : brand.parts,
    assemblyCategoryCount: groups.reduce((total, group) => total + group.assemblies.length, 0),
    kitCount: kits.length,
    kits
  };

  return <VehicleCatalogue brand={brand.name} brandSlug={slug} vehicle={vehicleName} vehicleSlug={vehicleSlug} thumbnailSrc={vehicle?.image?.src} catalogue={vehicleCatalogue} />;
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

