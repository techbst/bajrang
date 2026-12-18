"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Search } from "lucide-react";
import brandVehicles from "@/data/catalogue/brand-vehicles.json";
import searchProducts from "@/data/catalogue/static-search-products.json";
import { brandGroups } from "@/components/navigation/navigation-data";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export type StaticSearchProduct = (typeof searchProducts)[number];

const vehicleTypeLabels = {
  car: "Cars",
  motorcycle: "Motorcycles",
  tractor: "Trucks, HCVs & tractors"
} as const;

const categories = ["Body Parts", "Engine"] as const;
const years = Array.from({ length: 11 }, (_, index) => String(2026 - index));

type SearchOption = { value: string; label: string; group?: string };

function SearchableSelect({
  value,
  options,
  placeholder,
  disabled,
  glass,
  onChange
}: {
  value: string;
  options: SearchOption[];
  placeholder: string;
  disabled?: boolean;
  glass: boolean;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredOptions = options.filter((option) =>
    `${option.label} ${option.group ?? ""}`.toLocaleLowerCase().includes(normalizedQuery)
  );
  const selectedOption = options.find((option) => option.value === value);
  const groups = Array.from(new Set(filteredOptions.map((option) => option.group ?? "")));

  return (
    <Popover
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (!nextOpen) setQuery("");
      }}
    >
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn(
            "flex h-11 w-full min-w-0 items-center justify-between gap-2 rounded-md border px-2.5 text-left text-sm font-medium outline-none focus-visible:ring-2 disabled:cursor-not-allowed",
            glass
              ? "border-white/30 bg-slate-950/30 text-white focus-visible:ring-blue-300 disabled:bg-slate-950/20 disabled:text-slate-300"
              : "border-slate-300 bg-white text-slate-900 focus-visible:ring-primary disabled:bg-white disabled:text-slate-600"
          )}
        >
          <span className={cn("truncate", !selectedOption && (glass ? "text-slate-300" : "text-slate-500"))}>
            {selectedOption?.label ?? placeholder}
          </span>
          <ChevronDown aria-hidden="true" className="size-4 shrink-0 opacity-70" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        side="bottom"
        className="w-[var(--radix-popover-trigger-width)] overflow-hidden rounded-lg border border-slate-200 bg-white p-0 text-slate-900 shadow-xl"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 px-3">
          <Search aria-hidden="true" className="size-4 shrink-0 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${placeholder.toLowerCase()}...`}
            aria-label={`Search ${placeholder.toLowerCase()}`}
            className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>
        <div className="max-h-60 overflow-y-auto p-1" role="listbox">
          {filteredOptions.length ? groups.map((group) => (
            <div key={group || "options"}>
              {group ? <p className="px-2 py-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-400">{group}</p> : null}
              {filteredOptions.filter((option) => (option.group ?? "") === group).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={option.value === value}
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                    setQuery("");
                  }}
                  className="flex min-h-9 w-full items-center justify-between gap-3 rounded-md px-2 text-left text-sm hover:bg-blue-50 hover:text-primary focus-visible:bg-blue-50 focus-visible:outline-none"
                >
                  <span className="truncate">{option.label}</span>
                  {option.value === value ? <Check aria-hidden="true" className="size-4 shrink-0 text-primary" /> : null}
                </button>
              ))}
            </div>
          )) : (
            <p className="px-3 py-6 text-center text-sm text-slate-500">No options found.</p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function SearchModule({
  inputId,
  className,
  glass = false
}: {
  inputId?: string;
  className?: string;
  glass?: boolean;
}) {
  const router = useRouter();
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [category, setCategory] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const models = brandVehicles[brand as keyof typeof brandVehicles] ?? [];
  const brandOptions = Object.entries(vehicleTypeLabels).flatMap(([group, label]) =>
    brandGroups[group].map(({ name, slug }) => ({ value: slug, label: name, group: label }))
  );
  const matchingProduct = useMemo(
    () =>
      searchProducts.find(
        (product) =>
          product.brandSlug === brand &&
          product.model === model &&
          product.year === Number(year) &&
          product.category === category
      ),
    [brand, category, model, year]
  );

  useEffect(() => {
    if (brand && model && year && category) {
      if (matchingProduct) {
        router.push(`/search/product/${matchingProduct.id}`);
      } else {
        setSubmitted(true);
      }
    }
  }, [brand, category, matchingProduct, model, router, year]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (matchingProduct) router.push(`/search/product/${matchingProduct.id}`);
  }

  const labelClass = cn(
    "grid min-w-0 gap-1 text-left text-xs font-semibold",
    glass ? "text-white" : "text-slate-700"
  );
  return (
    <form
      onSubmit={submitSearch}
      id={inputId}
      role="search"
      aria-label="Find automotive parts"
      className={cn(
        "py-6 text-slate-900 border-b border-slate-200",
        glass && "bg-transparent text-white",
        className
      )}
    >
      <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
        <label className={labelClass}>
          <SearchableSelect
            value={brand}
            options={brandOptions}
            placeholder="Select Brand"
            glass={glass}
            onChange={(value) => {
              setBrand(value);
              setModel("");
              setCategory("");
              setSubmitted(false);
            }}
          />
        </label>

        <label className={labelClass}>
          <SearchableSelect
            value={model}
            options={models.map((name) => ({ value: name, label: name }))}
            placeholder={brand ? "Select a Model" : "Select a Brand First"}
            disabled={!models.length}
            glass={glass}
            onChange={(value) => {
              setModel(value);
              setSubmitted(false);
            }}
          />
        </label>

        <label className={labelClass}>
          <SearchableSelect
            value={year}
            options={years.map((value) => ({ value, label: value }))}
            placeholder="Select Year"
            disabled={!model}
            glass={glass}
            onChange={(value) => {
              setYear(value);
              setSubmitted(false);
            }}
          />
        </label>

        <label className={labelClass}>
          <SearchableSelect
            value={category}
            options={categories.map((value) => ({ value, label: value }))}
            placeholder="Select Category"
            disabled={!year}
            glass={glass}
            onChange={(value) => {
              setCategory(value);
              setSubmitted(false);
            }}
          />
        </label>

        <Button type="submit" className="h-11 sm:col-span-2 lg:col-span-1">
          <Search aria-hidden="true" className="size-4" /> Search
        </Button>
      </div>
      {submitted && !matchingProduct ? (
        <p className="mt-3 text-left text-sm font-medium text-slate-600" role="status">
          No static listing matches this vehicle, year, and category yet. Try another selection.
        </p>
      ) : null}
    </form>
  );
}
