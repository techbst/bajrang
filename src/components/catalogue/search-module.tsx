"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Search } from "lucide-react";
import { getClientCatalogueBrands, getClientCatalogueCategories, getClientCatalogueModels, getClientCatalogueParts } from "@/lib/api/catalogue-client";
import { slugifyCatalogueName } from "@/lib/catalogue-slugs";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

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
              {group ? <p className="px-2 py-2 text-[11px] font-bold uppercase tracking-wide text-white bg-primary">{group}</p> : null}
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
  const brandsQuery = useQuery({ queryKey: ["catalogue", "brands"], queryFn: ({ signal }) => getClientCatalogueBrands(signal), staleTime: 300_000 });
  const categoriesQuery = useQuery({ queryKey: ["catalogue", "categories"], queryFn: ({ signal }) => getClientCatalogueCategories(signal), staleTime: 300_000 });
  const selectedBrand = brandsQuery.data?.find((item) => item.id === brand);
  const modelsQuery = useQuery({ queryKey: ["catalogue", "models", brand], queryFn: ({ signal }) => getClientCatalogueModels(brand, signal), enabled: Boolean(brand), staleTime: 300_000 });
  const selectedModel = modelsQuery.data?.find((item) => item.id === model);
  const partsQuery = useQuery({ queryKey: ["catalogue", "parts", model], queryFn: ({ signal }) => getClientCatalogueParts(model, signal), enabled: Boolean(model), staleTime: 60_000 });
  const parts = partsQuery.data ?? [];
  const brandOptions = (brandsQuery.data ?? []).map((item) => ({ value: item.id, label: item.name, group: item.vehicleType === "four_w" ? "Cars" : item.vehicleType === "two_w" ? "Motorcycles" : "Trucks, HCVs & tractors" }));
  const groupedModels = Array.from((modelsQuery.data ?? []).reduce((groups, item) => {
    const key = item.name.trim().toLocaleLowerCase();
    const group = groups.get(key) ?? { name: item.name, ids: [] as string[] };
    group.ids.push(item.id);
    groups.set(key, group);
    return groups;
  }, new Map<string, { name: string; ids: string[] }>()).values());
  const modelOptions = groupedModels.map((item) => ({ value: item.ids.join(","), label: item.name }));
  const years = Array.from(new Set(parts.map((part) => part.vehicleModelVariant).filter((value): value is string => Boolean(value)))).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
  const categoryOptions = (categoriesQuery.data ?? []).map((item) => ({ value: item.id, label: item.name }));
  const matchingPart = parts.find((part) => part.vehicleModelVariant === year && part.partCategoryId === category);
  const selectedCategory = categoriesQuery.data?.find((item) => item.id === category);

  function openVehicleCatalogue() {
    if (!selectedBrand || !year) return;
    const params = new URLSearchParams();
    if (selectedCategory) params.set("category", selectedCategory.name);
    router.push(`/brands/${slugifyCatalogueName(selectedBrand.name)}/vehicles/${slugifyCatalogueName(year)}${params.size ? `?${params}` : ""}`);
  }

  useEffect(() => {
    if (brand && model && year && category) {
      if (matchingPart && selectedBrand) {
        openVehicleCatalogue();
      } else {
        setSubmitted(true);
      }
    }
  }, [brand, category, matchingPart, model, router, selectedBrand, year]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (matchingPart && selectedBrand) openVehicleCatalogue();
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
              setYear("");
              setCategory("");
              setSubmitted(false);
            }}
          />
        </label>

        <label className={labelClass}>
          <SearchableSelect
            value={model}
            options={modelOptions}
            placeholder={brand ? "Select a Model" : "Select a Brand First"}
            disabled={!modelOptions.length}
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
            options={categoryOptions}
            placeholder="Select Category"
            disabled={!year || categoriesQuery.isLoading}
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
      {submitted && !matchingPart ? (
        <p className="mt-3 text-left text-sm font-medium text-slate-600" role="status">
        No catalogue listing matches this vehicle, year, and category yet. Try another selection.
        </p>
      ) : null}
    </form>
  );
}
