import { Skeleton } from "@/components/ui/skeleton";
import { Container } from "@/components/common/container";

export function PartsSearchHeroSkeleton() {
  return (
    <section
      aria-label="Loading parts search"
      className="relative isolate z-[1] mt-[calc(-1*var(--store-header-height))] overflow-hidden bg-[#071f3d] pb-0 pt-(--store-header-height) text-white"
      role="status"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,10,25,0.98)_0%,rgba(2,10,25,0.88)_42%,rgba(2,10,25,0.3)_100%)]" />
      <Container className="pt-14 sm:pt-16 lg:pt-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
          <div className="w-full">
            <Skeleton className="mx-auto h-4 w-64 max-w-full bg-white/20" />
            <div className="mt-1 flex max-w-2xl flex-col items-center gap-2">
              <Skeleton className="h-6 w-full max-w-[34rem] bg-white/20 sm:h-10" />
              <Skeleton className="h-6 w-4/5 max-w-[28rem] bg-white/20 sm:h-10" />
            </div>
          </div>

          <div className="relative z-10 mb-[-56px] mt-8 w-full rounded-xl border border-white/15 bg-white p-3.5 shadow-lg sm:p-5">
            <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.5fr)_auto]">
              {Array.from({ length: 4 }, (_, index) => (
                <Skeleton key={index} className="h-11 w-full rounded-md bg-slate-200" />
              ))}
            </div>
          </div>
        </div>
      </Container>
      <span className="sr-only">Loading parts search</span>
    </section>
  );
}
