import { Skeleton } from "@/components/ui/skeleton";
import { Container } from "@/components/common/container";

export function HomeHeroSkeleton() {
  return (
    <section
      aria-label="Loading homepage hero"
      className="relative isolate mt-[calc(-1*var(--store-header-height,7rem))] overflow-hidden bg-[#071427] pt-(--store-header-height,7rem) text-white"
      role="status"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,20,39,0.9)_0%,rgba(7,20,39,0.65)_48%,rgba(7,20,39,0.35)_100%)]" aria-hidden="true" />
      <Container className="relative pt-10 pb-[clamp(8rem,38vw,16rem)] sm:pt-12 lg:flex lg:min-h-[clamp(25rem,55svh,33rem)] lg:flex-col lg:justify-center lg:py-14">
        <div className="w-full max-w-2xl space-y-4">
          <Skeleton className="h-4 w-64 max-w-full bg-white/20" />
          <div className="space-y-2">
            <Skeleton className="h-10 w-full max-w-[34rem] bg-white/20 sm:h-16" />
            <Skeleton className="h-10 w-4/5 max-w-[30rem] bg-white/20 sm:h-16" />
          </div>
          <div className="space-y-2 pt-1">
            <Skeleton className="h-4 w-full max-w-lg bg-white/20 sm:h-5" />
            <Skeleton className="h-4 w-5/6 max-w-lg bg-white/20 sm:h-5" />
          </div>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Skeleton className="h-11 w-full bg-white/20 sm:w-44" />
            <Skeleton className="h-11 w-full bg-white/20 sm:w-56" />
          </div>
          <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-white/20 bg-slate-950/35 sm:w-fit sm:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="space-y-2 border-white/15 px-3 py-2 odd:border-r sm:border-r sm:px-4 [&:nth-child(-n+2)]:border-b sm:[&:nth-child(-n+2)]:border-b-0">
                <Skeleton className="h-6 w-16 bg-white/20 sm:h-7" />
                <Skeleton className="h-3 w-20 bg-white/20" />
              </div>
            ))}
          </div>
          <div className="flex gap-1 pt-1">
            <Skeleton className="size-7 rounded-full bg-white/20" />
            <Skeleton className="size-7 rounded-full bg-white/20" />
          </div>
        </div>
      </Container>
      <div className="relative -mt-6 border border-white/10 py-5 backdrop-blur-[6px] lg:mt-0">
        <Container className="grid gap-3 xl:grid-cols-[11rem_minmax(0,1fr)] xl:items-center xl:gap-6">
          <Skeleton className="h-7 w-64 max-w-full bg-white/20" />
          <div className="grid gap-3 rounded-xl border border-white/15 p-3 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-11 w-full bg-white/20" />)}
          </div>
        </Container>
      </div>
      <span className="sr-only">Loading homepage hero</span>
    </section>
  );
}
