import { Skeleton } from "@/components/ui/skeleton";
import { PartsSearchHeroSkeleton } from "./parts-search-hero-skeleton";
import { HomeHeroSkeleton } from "./home-hero-skeleton";

export function StorePageSkeleton({ variant = "catalogue" }: { variant?: "home" | "catalogue" | "detail" | "checkout" | "cart" }) {
  return (
    <div className="" aria-label="Loading page" role="status">
      <span className="sr-only">Loading page content</span>
      {variant === "home" ? (
        <>
          <HomeHeroSkeleton />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-32 w-full rounded-2xl" />)}
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 py-8">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
            </div>
            <Skeleton className="min-h-72 w-full rounded-2xl" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-56 w-full rounded-2xl" />)}
          </div>
          <Skeleton className="h-64 w-full rounded-2xl" />
        </>
      ) : variant === "detail" ? (
        <>
        {/* <PartsSearchHeroSkeleton /> */}
        <div className="container space-y-3 pt-10">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-9 w-64 max-w-full" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
        <div className="container grid gap-8 pt-6 lg:grid-cols-2">
          <Skeleton className="aspect-square w-full rounded-2xl" />
          <div className="space-y-5 rounded-2xl border bg-white p-6">
            <Skeleton className="h-10 w-2/3" />
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-32 w-full" />
            {Array.from({ length: 6 }, (_, index) => <Skeleton key={index} className="h-8 w-full" />)}
          </div>
        </div>
        </>
      ) : variant === "checkout" || variant === "cart" ? (
        <>
        {/* <PartsSearchHeroSkeleton /> */}
        <div className="container space-y-3 pt-10">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-9 w-64 max-w-full" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
        <div className="container grid gap-6 pt-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="space-y-4 rounded-2xl border bg-white p-6">
            {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-20 w-full" />)}
          </div>
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
        </>
      ) : (
        <>
        {/* <PartsSearchHeroSkeleton /> */}
        <div className="container space-y-3 pt-10">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-9 w-64 max-w-full" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
        <div className="container">
          <Skeleton className="h-12 w-full rounded-xl" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => (
              <div key={index} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
                <Skeleton className="aspect-[4/3] w-full rounded-xl" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-9 w-full" />
              </div>
            ))}
          </div>
          </div>
        </>
      )}
    </div>
  );
}
