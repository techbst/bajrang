import { HomeHeroSkeleton } from "@/components/skeletons/home-hero-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div role="status" aria-label="Loading website">
      <span className="sr-only">Loading website</span>
      <div className="h-28 animate-pulse bg-slate-100" aria-hidden="true">
        <div className="mx-auto h-full max-w-[1920px] border-b border-slate-200 bg-white" />
      </div>
      <HomeHeroSkeleton />
      <div className="container grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4" aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-28 w-full" />)}
      </div>
    </div>
  );
}
