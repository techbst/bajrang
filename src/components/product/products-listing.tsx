"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  Filter,
  Search,
  SlidersHorizontal,
  X
} from "lucide-react";
import { getImageUrl } from "@/lib/image-url";
import type {
  ApiCataloguePart,
  ApiPartCategory,
  ApiVehicleBrand
} from "@/lib/api/catalogue";
import { PartsSearchHero } from "../catalogue/parts-search-hero";

type ProductBrand = { id: string; name: string; listingCount?: number };
type TaxonomyData = {
  categories?: ApiPartCategory[];
  partCategories?: ApiPartCategory[];
  vehicleBrands?: ApiVehicleBrand[];
  brands?: ApiVehicleBrand[];
  productBrands?: ProductBrand[];
  productBrand?: ProductBrand[];
  brandCategories?: Array<
    string | { id: string; name: string; listingCount?: number }
  >;
};
const pageSize = 12;
const parseSelected = (value: string) => value.split(",").filter(Boolean);

function FilterGroup({
  title,
  count,
  children
}: {
  title: string;
  count?: number;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(title === "Vehicle Type");
  return (
    <section className="border-b border-slate-200 py-4 last:border-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-3 text-left text-sm font-bold text-slate-900"
      >
        <span>
          {title}
          {count ? (
            <span className="text-primary ml-2 rounded-full bg-blue-50 px-2 py-0.5 text-xs">
              {count}
            </span>
          ) : null}
        </span>
        <ChevronDown
          className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open ? <div className="mt-3">{children}</div> : null}
    </section>
  );
}

function CheckList({
  items,
  selected,
  onToggle,
  searchable = false
}: {
  items: { id: string; name: string; count?: number }[];
  selected: string[];
  onToggle: (id: string) => void;
  searchable?: boolean;
}) {
  const [query, setQuery] = useState("");
  const filtered = items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <div>
      {searchable ? (
        <label className="mb-2 flex h-9 items-center gap-2 rounded-md border border-slate-200 px-2.5 text-slate-400">
          <Search className="size-3.5" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${items.length} options`}
            className="min-w-0 flex-1 text-xs text-slate-700 outline-none"
          />
        </label>
      ) : null}
      <div className="max-h-48 space-y-1 overflow-y-auto pr-1">
        {filtered.map((item) => (
          <label
            key={item.id}
            className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
          >
            <input
              type="checkbox"
              checked={selected.includes(item.id)}
              onChange={() => onToggle(item.id)}
              className="size-4 accent-[#0760bc]"
            />
            <span className="min-w-0 flex-1 truncate">{item.name}</span>
            {item.count !== undefined ? (
              <span className="text-xs text-slate-400">{item.count}</span>
            ) : null}
          </label>
        ))}
        {!filtered.length ? (
          <p className="py-2 text-xs text-slate-400">No options found.</p>
        ) : null}
      </div>
    </div>
  );
}

function ProductTile({ part }: { part: ApiCataloguePart }) {
  const image = part.media?.find((media) => media.kind === "image")?.url;
  const vehicleSlug = String(
    part.vehicleModelVariant || part.vehicleModel || ""
  )
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const brandSlug = String(part.vehicleBrand || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const href =
    brandSlug && vehicleSlug
      ? `/brands/${brandSlug}/vehicles/${vehicleSlug}/parts/${encodeURIComponent(part.id)}`
      : `/search/product/${encodeURIComponent(part.id)}`;
  const kind = part.makeType?.trim().toLowerCase();
  return (
    <Link
      href={href}
      className="group hover:border-primary/40 focus-visible:outline-primary flex min-h-[350px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_35px_rgba(15,23,42,0.09)] focus-visible:outline-2"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-white">
        <Image
          src={getImageUrl(image) || "/img/placeholder.webp"}
          alt={part.partName}
          fill
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 33vw, 50vw"
          className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col pt-4">
        {kind ? (
          <span
            className={`w-fit rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase ${kind === "genuine" ? "bg-emerald-50 text-emerald-700" : kind === "aftermarket" ? "text-primary bg-blue-50" : "bg-slate-100 text-slate-600"}`}
          >
            {kind}
          </span>
        ) : null}
        <p className="text-primary mt-2 text-sm font-extrabold tracking-wide">
          {part.partNo || part.oemNo || "Part number unavailable"}
        </p>
        <h2 className="mt-1 line-clamp-2 text-sm leading-5 font-semibold text-slate-900">
          {part.partName}
        </h2>
        <dl className="mt-auto space-y-1 pt-4 text-xs text-slate-500">
          <div className="flex justify-between gap-2 border-b border-slate-200 mb-3 pb-3">
            <dt>Vehicle</dt>
            <dd className="truncate font-medium text-slate-700">
              {part.vehicleBrand || "—"}
            </dd>
          </div>
          <div className="flex justify-between gap-2 border-b border-slate-200 mb-3 pb-3">
            <dt>Model</dt>
            <dd className="truncate font-medium text-slate-700">
              {part.vehicleModelVariant || part.vehicleModel || "—"}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt>Product brand</dt>
            <dd className="truncate font-medium text-slate-700">
              {part.productBrand || "—"}
            </dd>
          </div>
        </dl>
      </div>
    </Link>
  );
}

export function ProductsListing() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [taxonomy, setTaxonomy] = useState<TaxonomyData>({});
  const [parts, setParts] = useState<ApiCataloguePart[]>([]);
  const [fetchState, setFetchState] = useState({
    key: "",
    loading: true,
    error: false
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [debouncedSearch, setDebouncedSearch] = useState(
    searchParams.get("q") ?? ""
  );
  const [requestVersion, setRequestVersion] = useState(0);
  const searchInput = searchParams.get("q") ?? "";
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const sort = searchParams.get("sort") || "relevance";
  const categories = useMemo(
    () => taxonomy.categories ?? taxonomy.partCategories ?? [],
    [taxonomy]
  );
  const vehicleBrands = useMemo(
    () => taxonomy.vehicleBrands ?? taxonomy.brands ?? [],
    [taxonomy]
  );
  const productBrands = useMemo(
    () => taxonomy.productBrands ?? taxonomy.productBrand ?? [],
    [taxonomy]
  );
  const categoryKey = searchParams.get("category") ?? "";
  const vehicleTypeKey = searchParams.get("vehicleType") ?? "";
  const subcategoryKey = searchParams.get("subcategory") ?? "";
  const vehicleBrandKey = searchParams.get("vehicleBrand") ?? "";
  const vehicleModelKey = searchParams.get("vehicleModel") ?? "";
  const productBrandKey = searchParams.get("productBrand") ?? "";
  const brandCategoryKey = searchParams.get("brandCategory") ?? "";
  const variantKey = searchParams.get("variant") ?? "";
  const makeTypeKey = searchParams.get("makeType") ?? "";
  const categoryIds = useMemo(() => parseSelected(categoryKey), [categoryKey]);
  const vehicleTypes = useMemo(
    () => parseSelected(vehicleTypeKey),
    [vehicleTypeKey]
  );
  const subcategoryIds = useMemo(
    () => parseSelected(subcategoryKey),
    [subcategoryKey]
  );
  const vehicleBrandIds = useMemo(
    () => parseSelected(vehicleBrandKey),
    [vehicleBrandKey]
  );
  const vehicleModelIds = useMemo(
    () => parseSelected(vehicleModelKey),
    [vehicleModelKey]
  );
  const productBrandIds = useMemo(
    () => parseSelected(productBrandKey),
    [productBrandKey]
  );
  const brandCategories = useMemo(
    () => parseSelected(brandCategoryKey),
    [brandCategoryKey]
  );
  const variants = useMemo(() => parseSelected(variantKey), [variantKey]);
  const makeTypes = useMemo(() => parseSelected(makeTypeKey), [makeTypeKey]);
  const activeCount =
    vehicleTypes.length +
    categoryIds.length +
    subcategoryIds.length +
    vehicleBrandIds.length +
    vehicleModelIds.length +
    productBrandIds.length +
    brandCategories.length +
    variants.length +
    makeTypes.length;

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value) params.set(key, value);
        else params.delete(key);
      }
      if (!("page" in updates)) params.delete("page");
      router.replace(
        `${pathname}${params.size ? `?${params.toString()}` : ""}`,
        { scroll: false }
      );
    },
    [pathname, router, searchParams]
  );
  const updatePage = (nextPage: number) =>
    updateParams({ page: nextPage > 1 ? String(nextPage) : null });

  const toggleFilter = (key: string, id: string) => {
    const current = parseSelected(searchParams.get(key) ?? "");
    const next = current.includes(id)
      ? current.filter((value) => value !== id)
      : [...current, id];
    updateParams({
      [key]: next.length ? next.join(",") : null,
      ...(key === "vehicleBrand" ? { vehicleModel: null } : {})
    });
  };
  const clearFilters = () => {
    router.replace(pathname, { scroll: false });
  };

  useEffect(() => {
    const timer = window.setTimeout(
      () => setDebouncedSearch(searchInput.trim()),
      350
    );
    return () => window.clearTimeout(timer);
  }, [searchInput]);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/product-listing?options=1", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then((result) => setTaxonomy(result.taxonomy ?? {}))
      .catch(() => undefined);
    return () => controller.abort();
  }, []);
  const requestKey = `${debouncedSearch}:${requestVersion}`;
  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (debouncedSearch) params.set("q", debouncedSearch);
    fetch(`/api/product-listing${params.size ? `?${params}` : ""}`, {
      signal: controller.signal
    })
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then((result) => {
        setParts(result.items ?? []);
        setFetchState({ key: requestKey, loading: false, error: false });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setFetchState({ key: requestKey, loading: false, error: true });
      });
    return () => controller.abort();
  }, [debouncedSearch, requestKey]);
  useEffect(() => {
    if (!drawerOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [drawerOpen]);

  const loading = fetchState.key !== requestKey || fetchState.loading;
  const error = fetchState.key === requestKey && fetchState.error;

  const subcategories = useMemo(
    () =>
      categories
        .filter((category) => categoryIds.includes(category.id))
        .flatMap((category) => category.subcategories ?? []),
    [categories, categoryIds]
  );
  const models = useMemo(() => {
    const candidates = parts.filter(
      (part) =>
        !vehicleBrandIds.length ||
        vehicleBrandIds.some(
          (id) => id === part.vehicleBrandId || id === part.vehicleBrand
        )
    );
    return Array.from(
      new Map(
        candidates
          .filter((part) => part.vehicleModelId || part.vehicleModel)
          .map((part) => {
            const id = part.vehicleModelId || part.vehicleModel || "";
            return [
              id,
              {
                id,
                name: [part.vehicleModel, part.vehicleModelVariant]
                  .filter(Boolean)
                  .join(" ")
              }
            ];
          })
      ).values()
    );
  }, [parts, vehicleBrandIds]);
  const brandCategoryOptions = useMemo(() => {
    const taxonomyOptions = (taxonomy.brandCategories ?? []).map((item) =>
      typeof item === "string" ? { id: item, name: item } : item
    );
    return taxonomyOptions.length
      ? taxonomyOptions
      : Array.from(
          new Set(
            parts
              .map((part) => part.brandCategory)
              .filter((value): value is string => Boolean(value))
          )
        ).map((name) => ({ id: name, name }));
  }, [taxonomy.brandCategories, parts]);
  const variantOptions = useMemo(
    () =>
      Array.from(
        new Set(
          parts
            .map((part) => part.vehicleModelVariant?.trim())
            .filter((value): value is string => Boolean(value))
        )
      )
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .map((name) => ({ id: name, name })),
    [parts]
  );
  const makeTypeOptions = useMemo(
    () =>
      Array.from(
        new Set(
          parts
            .map((part) => part.makeType?.trim().toLowerCase())
            .filter((value): value is string => Boolean(value))
        )
      )
        .sort()
        .map((name) => ({
          id: name,
          name:
            name === "oem"
              ? "OEM"
              : name.charAt(0).toUpperCase() + name.slice(1)
        })),
    [parts]
  );
  const vehicleTypeOptions = useMemo(() => {
    const labels: Record<string, string> = {
      four_w: "Car",
      two_w: "Bike",
      hcv: "Tractor & HCV"
    };
    return Array.from(
      new Set(vehicleBrands.map((brand) => brand.vehicleType).filter(Boolean))
    ).map((type) => ({ id: type, name: labels[type] ?? type }));
  }, [vehicleBrands]);
  const vehicleBrandTypeById = useMemo(
    () => new Map(vehicleBrands.map((brand) => [brand.id, brand.vehicleType])),
    [vehicleBrands]
  );
  const vehicleBrandTypeByName = useMemo(
    () =>
      new Map(
        vehicleBrands.map((brand) => [
          brand.name.toLocaleLowerCase(),
          brand.vehicleType
        ])
      ),
    [vehicleBrands]
  );
  const filteredParts = useMemo(() => {
    const matchesAny = (
      selectedValues: string[],
      candidates: Array<string | null | undefined>
    ) =>
      !selectedValues.length ||
      selectedValues.some((value) =>
        candidates.some((candidate) => candidate === value)
      );
    const query = debouncedSearch.toLocaleLowerCase();
    return parts
      .filter(
        (part) =>
          matchesAny(vehicleTypes, [
            vehicleBrandTypeById.get(part.vehicleBrandId ?? "") ??
              vehicleBrandTypeByName.get(
                part.vehicleBrand?.toLocaleLowerCase() ?? ""
              )
          ]) &&
          matchesAny(categoryIds, [part.partCategoryId, part.partCategory]) &&
          matchesAny(subcategoryIds, [
            part.partSubcategoryId,
            part.partSubcategory
          ]) &&
          matchesAny(vehicleBrandIds, [
            part.vehicleBrandId,
            part.vehicleBrand
          ]) &&
          matchesAny(vehicleModelIds, [
            part.vehicleModelId,
            part.vehicleModel
          ]) &&
          matchesAny(productBrandIds, [
            part.productBrandId,
            part.productBrand
          ]) &&
          matchesAny(brandCategories, [part.brandCategory]) &&
          matchesAny(variants, [part.vehicleModelVariant?.trim()]) &&
          matchesAny(makeTypes, [part.makeType?.trim().toLowerCase()]) &&
          (!query ||
            [
              part.partName,
              part.partNo,
              part.oemNo,
              part.vehicleBrand,
              part.vehicleModel,
              part.productBrand
            ].some((value) => value?.toLocaleLowerCase().includes(query)))
      )
      .sort((a, b) =>
        sort === "name-asc"
          ? a.partName.localeCompare(b.partName)
          : sort === "name-desc"
            ? b.partName.localeCompare(a.partName)
            : sort === "newest"
              ? String(b.createdAt ?? "").localeCompare(
                  String(a.createdAt ?? "")
                )
              : 0
      );
  }, [
    parts,
    debouncedSearch,
    sort,
    vehicleTypes,
    vehicleBrandTypeById,
    vehicleBrandTypeByName,
    categoryIds,
    subcategoryIds,
    vehicleBrandIds,
    vehicleModelIds,
    productBrandIds,
    brandCategories,
    variants,
    makeTypes
  ]);
  const visibleParts = filteredParts.slice(0, page * pageSize);
  const filterContent = (
    <>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900">Filters</h2>
        <button
          type="button"
          onClick={clearFilters}
          className="text-primary text-xs font-semibold hover:underline"
        >
          Clear all
        </button>
      </div>
      <FilterGroup title="Vehicle Type" count={vehicleTypes.length}>
        <CheckList
          items={vehicleTypeOptions}
          selected={vehicleTypes}
          onToggle={(id) => toggleFilter("vehicleType", id)}
        />
      </FilterGroup>
      <FilterGroup title="Part Category" count={categoryIds.length}>
        <CheckList
          items={categories.map((item) => ({
            id: item.id,
            name: item.name,
            count: item.listingCount
          }))}
          selected={categoryIds}
          onToggle={(id) => toggleFilter("category", id)}
        />
      </FilterGroup>
      {categoryIds.length ? (
        <FilterGroup title="Part Subcategory" count={subcategoryIds.length}>
          <CheckList
            items={subcategories.map((item) => ({
              id: item.id,
              name: item.name,
              count: item.listingCount
            }))}
            selected={subcategoryIds}
            onToggle={(id) => toggleFilter("subcategory", id)}
          />
        </FilterGroup>
      ) : null}
      <FilterGroup title="Vehicle Brand" count={vehicleBrandIds.length}>
        <CheckList
          searchable
          items={vehicleBrands.map((item) => ({
            id: item.id,
            name: item.name,
            count: item.listingCount
          }))}
          selected={vehicleBrandIds}
          onToggle={(id) => toggleFilter("vehicleBrand", id)}
        />
      </FilterGroup>
      {vehicleBrandIds.length ? (
        <FilterGroup title="Vehicle Model" count={vehicleModelIds.length}>
          <CheckList
            searchable
            items={models.map((item) => ({ id: item.id, name: item.name }))}
            selected={vehicleModelIds}
            onToggle={(id) => toggleFilter("vehicleModel", id)}
          />
        </FilterGroup>
      ) : null}
      {variantOptions.length ? (
        <FilterGroup title="Variant" count={variants.length}>
          <CheckList
            items={variantOptions}
            selected={variants}
            onToggle={(id) => toggleFilter("variant", id)}
          />
        </FilterGroup>
      ) : null}
      <FilterGroup title="Product Brand" count={productBrandIds.length}>
        <CheckList
          searchable
          items={productBrands.map((item) => ({
            id: item.id,
            name: item.name,
            count: item.listingCount
          }))}
          selected={productBrandIds}
          onToggle={(id) => toggleFilter("productBrand", id)}
        />
      </FilterGroup>
      {brandCategoryOptions.length ? (
        <FilterGroup title="Brand Category" count={brandCategories.length}>
          <CheckList
            items={brandCategoryOptions}
            selected={brandCategories}
            onToggle={(id) => toggleFilter("brandCategory", id)}
          />
        </FilterGroup>
      ) : null}
      {makeTypeOptions.length ? (
        <FilterGroup title="Product Type" count={makeTypes.length}>
          <CheckList
            items={makeTypeOptions}
            selected={makeTypes}
            onToggle={(id) => toggleFilter("makeType", id)}
          />
        </FilterGroup>
      ) : null}
    </>
  );

  const activeChips = [
    ...vehicleTypes.map((id) => ({
      key: "vehicleType",
      id,
      name: vehicleTypeOptions.find((item) => item.id === id)?.name ?? id
    })),
    ...categoryIds.map((id) => ({
      key: "category",
      id,
      name: categories.find((item) => item.id === id)?.name ?? id
    })),
    ...subcategoryIds.map((id) => ({
      key: "subcategory",
      id,
      name: subcategories.find((item) => item.id === id)?.name ?? id
    })),
    ...vehicleBrandIds.map((id) => ({
      key: "vehicleBrand",
      id,
      name: vehicleBrands.find((item) => item.id === id)?.name ?? id
    })),
    ...vehicleModelIds.map((id) => ({
      key: "vehicleModel",
      id,
      name: models.find((item) => item.id === id)?.name ?? id
    })),
    ...productBrandIds.map((id) => ({
      key: "productBrand",
      id,
      name: productBrands.find((item) => item.id === id)?.name ?? id
    })),
    ...brandCategories.map((id) => ({ key: "brandCategory", id, name: id })),
    ...variants.map((id) => ({ key: "variant", id, name: `Variant: ${id}` })),
    ...makeTypes.map((id) => ({
      key: "makeType",
      id,
      name: makeTypeOptions.find((item) => item.id === id)?.name ?? id
    }))
  ];

  return (
    <main className="min-h-[70vh] bg-[#f7f9fc]">
      {/* <PartsSearchHero /> */}
      <div className="container py-8 sm:py-12">
        <header className="mb-8">
          <p className="text-primary text-center text-xs font-bold tracking-[0.18em] uppercase">
            Bajrang Auto Parts
          </p>
          <h1 className="m-auto mt-2 max-w-3xl text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
            Explore our extensive range of OEM and Aftermarket spare parts.
          </h1>
        </header>
        
        <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="hidden rounded-xl border border-slate-200 bg-white p-5 lg:block">
            {filterContent}
          </aside>
          <section aria-label="Product results" className="min-w-0">
            
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-600">
                <strong className="text-slate-900">
                  {filteredParts.length.toLocaleString("en-IN")}
                </strong>{" "}
                products
              </p>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="bg-primary fixed right-4 bottom-4 left-4 z-30 flex h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold text-white shadow-lg lg:hidden"
              >
                <Filter className="size-4" />
                Filters
                {activeCount ? (
                  <span className="text-primary rounded-full bg-white px-2 py-0.5 text-xs">
                    {activeCount}
                  </span>
                ) : null}
              </button>
            </div>
            {activeChips.length ? (
              <div className="mb-4 flex flex-wrap gap-2">
                {activeChips.map((chip) => (
                  <button
                    key={`${chip.key}-${chip.id}`}
                    type="button"
                    onClick={() => toggleFilter(chip.key, chip.id)}
                    className="text-primary inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold"
                  >
                    {chip.name}
                    <X className="size-3" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearFilters}
                  className="hover:text-primary px-2 text-xs font-semibold text-slate-500"
                >
                  Clear all
                </button>
              </div>
            ) : null}
            <div className="mb-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center">
          <label className="relative min-w-0 flex-1">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
            <span className="sr-only">Search products</span>
            <input
              value={searchInput}
              onChange={(event) =>
                updateParams({ q: event.target.value || null })
              }
              placeholder="Search by product name or part number"
              className="focus:border-primary focus:ring-primary/10 h-11 w-full rounded-lg border border-slate-200 pr-3 pl-10 text-sm outline-none focus:ring-2"
            />
          </label>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="size-4 text-slate-500" />
            <label htmlFor="product-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="product-sort"
              value={sort}
              onChange={(event) =>
                updateParams({
                  sort:
                    event.target.value === "relevance"
                      ? null
                      : event.target.value
                })
              }
              className="focus:border-primary h-11 min-w-44 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="newest">Newest</option>
              <option value="name-asc">Product Name (A–Z)</option>
              <option value="name-desc">Product Name (Z–A)</option>
            </select>
          </div>
        </div>
            {loading && !parts.length ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }, (_, index) => (
                  <div
                    key={index}
                    className="animate-pulse rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="aspect-[4/3] rounded-lg bg-slate-100" />
                    <div className="mt-4 h-4 w-2/3 rounded bg-slate-100" />
                    <div className="mt-3 h-4 rounded bg-slate-100" />
                    <div className="mt-6 h-3 w-1/2 rounded bg-slate-100" />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-white p-10 text-center"
              >
                <p className="font-semibold text-slate-900">
                  Products could not be loaded
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Please try again in a moment.
                </p>
                <button
                  type="button"
                  onClick={() => setRequestVersion((value) => value + 1)}
                  className="bg-primary mt-4 rounded-lg px-4 py-2 text-sm font-semibold text-white"
                >
                  Retry
                </button>
              </div>
            ) : visibleParts.length ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                {visibleParts.map((part) => (
                  <ProductTile key={part.id} part={part} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <div className="text-primary mx-auto grid size-12 place-items-center rounded-full bg-blue-50">
                  <Search className="size-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-slate-900">
                  No matching parts found
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Try adjusting your search or clearing one or more filters.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="border-primary text-primary mt-5 rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-blue-50"
                >
                  Clear filters
                </button>
              </div>
            )}
            {!loading &&
            !error &&
            visibleParts.length < filteredParts.length ? (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => updatePage(page + 1)}
                  className="bg-primary rounded-lg px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
                >
                  Load more products
                </button>
                <p className="mt-2 text-xs text-slate-500">
                  Showing {visibleParts.length} of {filteredParts.length}
                </p>
              </div>
            ) : null}
          </section>
        </div>
      </div>
      {drawerOpen ? (
        <div
          className="fixed inset-0 z-50 bg-slate-950/45 lg:hidden"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDrawerOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-filters-title"
            className="absolute inset-y-0 left-0 flex w-[min(90vw,380px)] flex-col bg-white shadow-2xl"
          >
            <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <h2
                  id="mobile-filters-title"
                  className="font-bold text-slate-900"
                >
                  Filters
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {activeCount} active
                </p>
              </div>
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setDrawerOpen(false)}
                className="grid size-9 place-items-center rounded-full border border-slate-200"
              >
                <X className="size-4" />
              </button>
            </header>
            <div className="flex-1 overflow-y-auto px-5 py-2">
              {filterContent}
            </div>
            <footer className="grid grid-cols-2 gap-3 border-t border-slate-200 bg-white p-4">
              <button
                type="button"
                onClick={clearFilters}
                className="h-11 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700"
              >
                Clear all
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="bg-primary h-11 rounded-lg text-sm font-bold text-white"
              >
                Show {filteredParts.length.toLocaleString("en-IN")} results
              </button>
            </footer>
          </section>
        </div>
      ) : null}
    </main>
  );
}
