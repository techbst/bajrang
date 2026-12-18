import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div role="status" aria-label="Loading website">
      <span className="sr-only">Loading website</span>
      <div className="h-28 animate-pulse bg-slate-100" aria-hidden="true">
        <div className="mx-auto h-full max-w-[1920px] border-b border-slate-200 bg-white" />
      </div>
      <main className="container space-y-5 py-8" aria-hidden="true">
        <Skeleton className="h-10 w-2/3 max-w-xl" />
        <Skeleton className="h-5 w-full max-w-2xl" />
        <Skeleton className="h-64 w-full rounded-2xl" />
      </main>
    </div>
  );
}
