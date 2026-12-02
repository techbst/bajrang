import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  CarFront,
  Truck,
  Wrench
} from "lucide-react";
import { Container } from "@/components/common/container";
import { brandGroups } from "@/components/navigation/navigation-data";
import { PartsFinder } from "@/components/catalogue/parts-finder";
import { CompanyCta } from "@/components/company/company-cta";
import { SectionEyebrow } from "@/components/common/section-eyebrow";
import { buttonVariants } from "@/components/ui/button";
import type { ApiVehicleBrand } from "@/lib/api/catalogue";

type CategoryKey = "car" | "motorcycle" | "truck";
const categories: Record<
  CategoryKey,
  {
    label: string;
    group: keyof typeof brandGroups;
    description: string;
    icon: typeof CarFront;
  }
> = {
  car: {
    label: "Car parts",
    group: "car",
    description: "Source car spares by brand and vehicle model.",
    icon: CarFront
  },
  motorcycle: {
    label: "Motorcycle parts",
    group: "motorcycle",
    description: "Browse two-wheeler parts by make and model.",
    icon: Wrench
  },
  truck: {
    label: "Truck & HCV parts",
    group: "tractor",
    description: "Find parts for trucks, commercial vehicles, and tractors.",
    icon: Truck
  }
};

export function CatalogueLanding({
  category = "motorcycle",
  apiBrands = []
}: {
  category?: string;
  apiBrands?: ApiVehicleBrand[];
}) {
  const selected = (
    category in categories ? category : "motorcycle"
  ) as CategoryKey;
  const details = categories[selected];
  const staticBrands = brandGroups[details.group];
  const brands = apiBrands.map((brand) => ({
    ...brand,
    slug: slugify(brand.name),
    short:
      brand.imageUrl ??
      staticBrands.find(
        (item) => item.name.toLowerCase() === brand.name.toLowerCase()
      )?.short ??
      "/img/brands/our-term-1.webp"
  }));

  return (
    <main className="bg-[#f6f9fc] pb-16 sm:pb-20">
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <img
          src="/img/home/hero.webp"
          alt=""
          className="absolute inset-0 -z-20 size-full object-cover object-[center_40%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,10,25,0.98)_0%,rgba(2,10,25,0.88)_42%,rgba(2,10,25,0.3)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(7,96,188,0.5),transparent_55%)]"
        />
        <Container className="grid gap-10 py-12 sm:py-16 lg:min-h-[500px] lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-14 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-blue-100">
              <BadgeCheck className="size-4" /> Bajrang Auto Part · B2B
              catalogue
            </span>
            <h1 className="mt-5 max-w-2xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Find the right part for your business
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Browse parts by vehicle brand and model, or search by part number
              and name. Our team can also help source items not yet listed.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="https://wa.me/919718346347" className={buttonVariants()}>
                WhatsApp our team <ArrowRight className="size-4" />
              </a>
              <Link
                href="/contact"
                className={buttonVariants({ variant: "light" })}
              >
                Contact us
              </Link>
            </div>
          </div>
          <div
            className="grid grid-cols-2 gap-3 sm:gap-4"
            aria-label="Catalogue highlights"
          >
            {[
              { value: "114,425+", label: "Parts published", icon: Boxes },
              { value: "50+", label: "Markets served", icon: Truck },
              { value: "OEM", label: "Genuine supply", icon: BadgeCheck },
              { value: "B2B", label: "Wholesale focus", icon: Wrench }
            ].map(({ value, label, icon: StatIcon }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm sm:p-5"
              >
                <StatIcon className="size-5 text-blue-300" />
                <p className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                  {value}
                </p>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="pt-8 sm:pt-10">
        <section
          aria-labelledby="parts-search-title"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_32px_rgba(16,36,74,0.07)] sm:p-7"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionEyebrow>Search catalogue</SectionEyebrow>
              <h2
                id="parts-search-title"
                className="mt-2 text-xl font-bold text-slate-950 sm:text-2xl"
              >
                Search by part number, name, or brand
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-500">
              Have an OEM number or product description? Search the catalogue or
              send it to our team.
            </p>
          </div>
          <PartsFinder className="mt-5 border-0 p-0 shadow-none sm:p-0" />
        </section>

        <section className="mt-10" aria-labelledby="browse-brand-title">
          <div>
            <SectionEyebrow>Browse by brand</SectionEyebrow>
            <h2
              id="browse-brand-title"
              className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
            >
              Choose a vehicle maker
            </h2>
            <p className="mt-2 text-sm text-slate-600">{details.description}</p>
          </div>
          <nav
            aria-label="Vehicle category"
            className="mt-5 grid grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-white p-1 sm:mt-6 sm:gap-2 sm:p-1.5"
          >
            {Object.entries(categories).map(([key, value]) => (
              <Link
                key={key}
                href={`/catalogue?category=${key}`}
                aria-current={selected === key ? "page" : undefined}
                className={`flex min-h-10 items-center justify-center rounded-lg px-2 py-2 text-center text-[11px] leading-tight font-semibold transition-colors sm:min-h-11 sm:px-4 sm:text-sm ${selected === key ? "bg-primary text-white shadow-sm" : "hover:text-primary text-slate-600 hover:bg-blue-50"}`}
              >
                {value.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {brands.map((brand) => {
              const models = brand.modelCount;
              return (
                <article
                  key={brand.slug}
                  className="group flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(16,36,74,0.045)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_36px_rgba(7,96,188,0.11)]"
                >
                  <Link
                    href={`/brands/${brand.slug}`}
                    className="flex min-w-0 items-center gap-4"
                    aria-label={`Browse ${brand.name} parts`}
                  >
                    <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-slate-50 p-2">
                      <img
                        src={`${process.env.NEXT_PUBLIC_BACKEND_URL}/${brand.short}`}
                        alt={`${brand.name} logo`}
                        className="size-full object-contain"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="group-hover:text-primary block truncate text-base font-bold text-slate-900">
                        {brand.name}
                      </span>
                      <span className="mt-1 block text-xs text-slate-500">
                        {models
                          ? `${models} vehicle models`
                          : "Browse catalogue"}
                      </span>
                    </span>
                  </Link>
                  <Link
                    href={`/brands/${brand.slug}`}
                    className="text-primary mt-4 inline-flex items-center gap-1.5 text-sm font-bold"
                  >
                    Browse parts{" "}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </article>
              );
            })}
            {selected === "motorcycle" ? (
              <article className="flex min-h-[190px] flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5">
                <div>
                  <span className="inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold tracking-wide text-amber-700">
                    COMING SOON
                  </span>
                  <h3 className="mt-4 text-base font-bold text-slate-900">
                    KTM
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Ask us about sourcing availability.
                  </p>
                </div>
                <Link
                  href="/contact?brand=KTM"
                  className="text-primary mt-4 inline-flex items-center gap-1.5 text-sm font-bold"
                >
                  Enquire <ArrowRight className="size-4" />
                </Link>
              </article>
            ) : null}
          </div>
        </section>

        <CompanyCta
          eyebrow="Can't find your part?"
          title="Send us a part number or vehicle detail"
          description="We can check additional OEM and aftermarket sourcing options for your business."
          label="Send an enquiry"
          className="mt-10"
        />
      </Container>
    </main>
  );
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
