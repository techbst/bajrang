"use client";

import Image from "next/image";
import Link from "next/link";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { LoaderCircle, Search } from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent
} from "react";
import { useRouter } from "next/navigation";
import { PartsSearchHero } from "./parts-search-hero";
import { getProducts } from "@/lib/api/products";
import { getCategories } from "@/lib/api/categories";
import { queryKeys } from "@/lib/api/query-keys";
import { getImageUrl } from "@/lib/image-url";
import type { Product } from "@/types/ecommerce";
import type { Category } from "@/types/ecommerce";
import { SearchModule } from "./search-module";

type SearchBrand = { name: string; slug: string };

function getPartNumber(product: Product) {
  return (
    product.variants.find((variant) => variant.sku)?.sku ||
    product.inventory.sku ||
    ""
  );
}

function getAttribute(product: Product, pattern: RegExp) {
  return product.variants
    .flatMap((variant) => variant.attributes)
    .find((attribute) => pattern.test(attribute.name))?.value;
}

function productSearchText(product: Product) {
  return [
    getPartNumber(product),
    product.name,
    product.description,
    product.brand?.name,
    product.categoryIds.join(" "),
    ...product.variants.flatMap((variant) => [
      variant.sku,
      ...variant.attributes.flatMap(({ name, value }) => [name, value])
    ])
  ]
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase();
}

function getCategoryNames(product: Product, categories: Category[]) {
  return product.categoryIds
    .map((id) => categories.find((category) => category.id === id)?.name || id)
    .join(", ");
}

function Highlight({ text, query }: { text: string; query: string }) {
  const terms = query.trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return <>{text}</>;
  const expression = new RegExp(
    `(${terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "ig"
  );
  return (
    <>
      {text.split(expression).map((part, index) =>
        terms.some(
          (term) => part.toLocaleLowerCase() === term.toLocaleLowerCase()
        ) ? (
          <mark
            key={`${part}-${index}`}
            className="rounded bg-blue-100 text-inherit"
          >
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
}

function ProductImage({
  product,
  className
}: {
  product: Product;
  className: string;
}) {
  const image = product.images[0];
  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-lg ${className}`}
    >
      <Image
        src={image ? getImageUrl(image.url) : "/img/placeholder.webp"}
        alt={image?.alt || product.name}
        fill
        sizes="(min-width: 1024px) 20vw, 40vw"
        className="object-contain p-2"
      />
    </span>
  );
}

function ProductCard({
  product,
  categories
}: {
  product: Product;
  categories: Category[];
}) {
  const partNumber = getPartNumber(product);
  const brandCategory = getAttribute(product, /brand.?category|make.?type/i);
  const vehicle = getAttribute(product, /vehicle|model|fitment/i);
  const category = getCategoryNames(product, categories);

  return (
    <Link
      href={
        product.slug.startsWith("/")
          ? product.slug
          : `/products/${encodeURIComponent(product.slug)}`
      }
      className="group hover:border-primary/40 focus-visible:outline-primary flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2"
    >
      <ProductImage product={product} className="aspect-[4/3] w-full" />
      <div className="flex flex-1 flex-col pt-4">
        <p className="text-primary text-sm font-extrabold tracking-wide">
          {partNumber || "Part number unavailable"}
        </p>
        <h3 className="group-hover:text-primary mt-2 line-clamp-2 font-semibold text-slate-900">
          {product.name}
        </h3>
        {brandCategory ? (
          <span className="text-primary mt-3 w-fit rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold">
            {brandCategory}
          </span>
        ) : null}
        <dl className="mt-auto space-y-1.5 pt-4 text-xs text-slate-500">
          <div className="flex justify-between gap-1 text-sm">
            <dt className="font-semibold text-slate-700">Category:</dt>
            <dd className="truncate">{category || "Not provided"}</dd>
          </div>
          <div className="flex justify-between gap-1 text-sm border-t-1 border-slate-200 mt-2 pt-3 mb-3">
            <dt className="font-semibold text-slate-700">Brand:</dt>
            <dd className="truncate">
              {product.brand?.name || "Not provided"}
            </dd>
          </div>
          {vehicle ? (
            <div className="flex justify-between gap-1 text-sm border-t-1 border-slate-200 mt-2 pt-3 mb-3">
              <dt className="font-semibold text-slate-700">Vehicle:</dt>
              <dd className="truncate">{vehicle}</dd>
            </div>
          ) : null}
        </dl>
      </div>
    </Link>
  );
}

function ProductCardSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-4">
      <div className="aspect-[4/3] rounded-lg bg-slate-100" />
      <div className="mt-4 h-4 w-2/3 rounded bg-slate-100" />
      <div className="mt-3 h-5 w-full rounded bg-slate-100" />
      <div className="mt-2 h-5 w-4/5 rounded bg-slate-100" />
      <div className="mt-6 h-10 rounded bg-slate-100" />
    </div>
  );
}

export function PartsSearchResults({
  initialQuery = "",
  brand,
  model,
  catalogueHref
}: {
  initialQuery?: string;
  brand?: SearchBrand;
  model?: string;
  catalogueHref?: string;
}) {
  const router = useRouter();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery.trim());
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    function closeOnOutside(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    document.addEventListener("pointerdown", closeOnOutside);
    return () => document.removeEventListener("pointerdown", closeOnOutside);
  }, []);

  const productsQuery = useInfiniteQuery({
    queryKey: queryKeys.products({
      search: debouncedQuery,
      brand: brand?.slug,
      model
    }),
    queryFn: ({ signal, pageParam }) =>
      getProducts({ search: debouncedQuery, page: pageParam }, { signal }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) =>
      lastPage.length ? pages.length + 1 : undefined,
    enabled: debouncedQuery.length >= 2,
    staleTime: 60_000,
    select: (result) => ({
      ...result,
      pages: result.pages.map((page) =>
        page.filter((product) => {
          const matchesBrand = !brand || product.brand?.slug === brand.slug;
          const modelText = getAttribute(
            product,
            /vehicle|model|fitment/i
          )?.toLocaleLowerCase();
          return (
            matchesBrand &&
            (!model || modelText?.includes(model.toLocaleLowerCase()))
          );
        })
      )
    })
  });
  const categoriesQuery = useQuery({
    queryKey: queryKeys.categories(),
    queryFn: getCategories,
    enabled: debouncedQuery.length >= 2,
    staleTime: 60_000
  });

  const products = productsQuery.data?.pages.flat() ?? [];
  const categories = categoriesQuery.data ?? [];
  const matches = useMemo(() => {
    if (debouncedQuery.length < 2) return [];
    const terms = debouncedQuery
      .toLocaleLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    const uniqueProducts = Array.from(
      new Map(products.map((product) => [product.id, product])).values()
    );
    return uniqueProducts.filter((product) => {
      const searchableText = productSearchText(product);
      return terms.every((term) => searchableText.includes(term));
    });
  }, [debouncedQuery, products]);
  const suggestions = matches.slice(0, 8);

  function openProduct(product: Product) {
    setIsOpen(false);
    router.push(
      product.slug.startsWith("/")
        ? product.slug
        : `/products/${encodeURIComponent(product.slug)}`
    );
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
      setActiveIndex(-1);
    } else if (event.key === "ArrowDown" && suggestions.length) {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((index) => (index + 1) % suggestions.length);
    } else if (event.key === "ArrowUp" && suggestions.length) {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((index) =>
        index <= 0 ? suggestions.length - 1 : index - 1
      );
    } else if (
      event.key === "Enter" &&
      isOpen &&
      activeIndex >= 0 &&
      suggestions[activeIndex]
    ) {
      event.preventDefault();
      openProduct(suggestions[activeIndex]);
    }
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (brand) params.set("brand", brand.slug);
    if (model) params.set("model", model);
    setIsOpen(false);
    router.push(`/search${params.size ? `?${params.toString()}` : ""}`);
  }

  const showSuggestions = isOpen && query.trim().length >= 2;
  const queryError = productsQuery.isError;

  return (
    <main className="min-h-[65vh]">
      {/* <PartsSearchHero showSearch={true} /> */}

      <div className="container-narrow container py-20">
        <header className="text-center">
          <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase">
            Parts catalogue
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Search Car, Bike, Tractor &amp; HCV Parts
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Find parts by part number, name, brand, description, or vehicle
            model. Trade pricing and availability are confirmed with your quote.
          </p>
        </header>

        <div ref={wrapperRef} className="relative z-20 mx-auto mt-7 max-w-3xl">
          <form
            onSubmit={submitSearch}
            role="search"
            className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm sm:flex-row"
          >
            {brand ? (
              <input type="hidden" name="brand" value={brand.slug} />
            ) : null}
            {model ? <input type="hidden" name="model" value={model} /> : null}
            <label htmlFor="parts-search-page" className="sr-only">
              Search by part number, name, description, or brand
            </label>
            <div className="relative min-w-0 flex-1">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400"
              />
              <input
                ref={inputRef}
                id="parts-search-page"
                name="q"
                type="search"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded={showSuggestions}
                aria-controls="parts-autocomplete-list"
                aria-activedescendant={
                  activeIndex >= 0
                    ? `part-suggestion-${activeIndex}`
                    : undefined
                }
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(-1);
                  setIsOpen(true);
                }}
                onFocus={() => setIsOpen(true)}
                onKeyDown={handleKeyDown}
                placeholder="Search part number, product name, description, or brand..."
                className="focus:border-primary focus:ring-primary/10 h-11 w-full rounded-lg border border-transparent pr-3 pl-10 text-sm outline-none placeholder:text-slate-400 focus:ring-2"
              />
            </div>
            <button
              type="submit"
              className="bg-primary inline-flex h-11 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Search
            </button>
          </form>

          {showSuggestions ? (
            <div
              id="parts-autocomplete-list"
              role="listbox"
              className="absolute inset-x-0 top-full mt-2 max-h-[min(70vh,34rem)] overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-2xl"
            >
              {productsQuery.isFetching ||
              (query.trim().length >= 2 && query.trim() !== debouncedQuery) ? (
                <div className="flex items-center justify-center gap-2 px-4 py-8 text-sm text-slate-500">
                  <LoaderCircle className="text-primary size-4 animate-spin" />
                  Searching parts...
                </div>
              ) : queryError ? (
                <p
                  className="px-4 py-8 text-center text-sm text-slate-600"
                  role="status"
                >
                  Search is temporarily unavailable. Please try again.
                </p>
              ) : suggestions.length ? (
                <>
                  {suggestions.map((product, index) => {
                    const partNumber = getPartNumber(product);
                    const brandCategory = getAttribute(
                      product,
                      /brand.?category|make.?type/i
                    );
                    const vehicle = getAttribute(
                      product,
                      /vehicle|model|fitment/i
                    );
                    const meta = [
                      getCategoryNames(product, categories),
                      product.brand?.name,
                      vehicle
                    ]
                      .filter(Boolean)
                      .join(" · ");
                    return (
                      <button
                        key={product.id}
                        id={`part-suggestion-${index}`}
                        type="button"
                        role="option"
                        aria-selected={index === activeIndex}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => openProduct(product)}
                        className={`flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors ${index === activeIndex ? "bg-blue-50" : "hover:bg-slate-50"}`}
                      >
                        <ProductImage product={product} className="size-14" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-bold text-slate-900">
                            <Highlight
                              text={partNumber || product.name}
                              query={query}
                            />
                          </span>
                          {brandCategory ? (
                            <span className="mt-1 inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                              {brandCategory}
                            </span>
                          ) : null}
                          <span className="mt-1 block truncate text-xs text-slate-500">
                            <Highlight
                              text={meta || product.description}
                              query={query}
                            />
                          </span>
                        </span>
                      </button>
                    );
                  })}
                  <Link
                    href={`/search?${new URLSearchParams({ q: query.trim(), ...(brand ? { brand: brand.slug } : {}), ...(model ? { model } : {}) })}`}
                    onClick={() => setIsOpen(false)}
                    className="text-primary mt-1 block rounded-lg border-t border-slate-100 px-3 py-3 text-center text-sm font-semibold hover:bg-blue-50"
                  >
                    View All Results
                  </Link>
                </>
              ) : (
                <p
                  className="px-4 py-8 text-center text-sm text-slate-600"
                  role="status"
                >
                  No products match “{query.trim()}”. Try a part number, name,
                  description, or brand.
                </p>
              )}
            </div>
          ) : null}
        </div>

        {brand && catalogueHref ? (
          <div className="mx-auto mt-3 flex max-w-3xl flex-wrap items-center justify-between gap-2 text-sm">
            <p className="text-slate-600">
              Searching in{" "}
              <strong>
                {brand.name}
                {model ? ` ${model}` : ""}
              </strong>
            </p>
            <Link
              href={catalogueHref}
              className="text-primary font-semibold hover:underline"
            >
              Browse vehicle catalogue
            </Link>
          </div>
        ) : null}

        {initialQuery.trim().length >= 2 ? (
          <section className="mt-12" aria-labelledby="search-results-title">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2
                  id="search-results-title"
                  className="text-xl font-bold text-slate-900"
                >
                  Search results
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Matches for “{initialQuery.trim()}”
                </p>
              </div>
            </div>
            {productsQuery.isLoading ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 8 }, (_, index) => (
                  <ProductCardSkeleton key={index} />
                ))}
              </div>
            ) : queryError ? (
              <div className="rounded-xl border border-rose-200 bg-white p-8 text-center text-sm text-slate-600">
                Couldn’t load products right now. Please try again.
              </div>
            ) : matches.length ? (
              <>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {matches.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      categories={categories}
                    />
                  ))}
                </div>
                {productsQuery.hasNextPage ? (
                  <div className="mt-7 text-center">
                    <button
                      type="button"
                      disabled={productsQuery.isFetchingNextPage}
                      onClick={() => productsQuery.fetchNextPage()}
                      className="border-primary text-primary rounded-lg border px-5 py-2.5 text-sm font-semibold transition hover:bg-blue-50 disabled:opacity-60"
                    >
                      {productsQuery.isFetchingNextPage
                        ? "Loading..."
                        : "Load More"}
                    </button>
                  </div>
                ) : null}
              </>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <p className="font-semibold text-slate-800">
                  No matching parts found
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Try a different part number, product name, description, or
                  brand.
                </p>
              </div>
            )}
          </section>
        ) : (<></>
          // <section className="mt-12" aria-labelledby="popular-products-title">
          //   <div className="text-center">
          //     <h2
          //       id="popular-products-title"
          //       className="text-2xl font-bold tracking-tight text-slate-950"
          //     >
          //       Popular Products
          //     </h2>
          //     <p className="mt-2 text-sm text-slate-600">
          //       Explore our most searched automotive spare parts.
          //     </p>
          //   </div>
          //   <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          //     <p className="font-semibold text-slate-800">
          //       Popular products are unavailable right now.
          //     </p>
          //     <p className="mt-2 text-sm text-slate-500">
          //       Search the catalogue above to find available parts.
          //     </p>
          //   </div>
          // </section>
        )}
      </div>
    </main>
  );
}
