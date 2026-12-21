"use client";

import Link from "next/link";
import { ArrowRight, Globe2, PackageCheck, Ship } from "lucide-react";
import type { TrustedSupplierData } from "@/data/home/trusted-supplier";
import { trustedSupplierData } from "@/data/home/trusted-supplier";
import { useHomepageContent } from "./homepage-content";

const statIcons = [Ship, Globe2, PackageCheck] as const;

type TrustedSupplierProps = {
  data?: TrustedSupplierData;
};

export function TrustedSupplier({ data = trustedSupplierData }: TrustedSupplierProps) {
  const editable = useHomepageContent("trustedSupplier", null) as any;
  const content: TrustedSupplierData & { eyebrow: string } = editable
    ? {
        ...data,
        eyebrow: editable.eyebrow ?? "GLOBAL AUTOMOTIVE PARTNER",
        title: editable.heading ?? data.title,
        description: editable.text ?? data.description,
        ctaLabel: editable.buttonText ?? data.ctaLabel,
        ctaHref: editable.buttonHref ?? data.ctaHref,
      }
    : { ...data, eyebrow: "GLOBAL AUTOMOTIVE PARTNER" };

  return (
    <section
      className="relative isolate overflow-hidden bg-linear-to-b from-[#0066A8] to-[#004877] py-16 sm:py-20 lg:py-24"
      aria-labelledby="trusted-supplier-title"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover absolute top-0 left-0 opacity-[0.2] -z-1"
      >
        <source src="/img/video/bg-1.mp4" type="video/mp4" />
      </video>
    
      <div className="container z-1">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <header className="max-w-2xl">
            <p className="mb-5 flex items-center gap-3 text-xs font-bold text-white uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-[#fff]" />
              {content.eyebrow}
            </p>
            <h2
              id="trusted-supplier-title"
              className="text-3xl font-bold text-white uppercase sm:text-4xl"
            >
              {content.title}
            </h2>
            <p className="mt-5 max-w-xl text-white/70 leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {content.description}
            </p>
            <Link
              href={content.ctaHref}
              className="group mt-8 inline-flex h-12 items-center gap-3 rounded-lg bg-[#fff] px-5 text-sm font-semibold text-primary shadow-[0_8px_20px_rgba(7,96,188,0.16)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#000] hover:text-white hover:shadow-[0_12px_26px_rgba(7,96,188,0.23)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000] focus-visible:ring-offset-2"
            >
              {content.ctaLabel}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.8} />
            </Link>
          </header>

          <ul className="grid border-y border-[#0760BC]/15 sm:grid-cols-3 sm:border-y-0">
            {content.stats.map((stat, index) => {
              const Icon = statIcons[index] ?? PackageCheck;
              const [metric, ...labelParts] = stat.title.split(" ");
              const label = labelParts.join(" ");

              return (
                <li
                  key={stat.title}
                  className={`group relative py-6 transition-colors duration-300 sm:px-5 sm:py-3 lg:px-7 ${
                    index > 0 ? "border-t border-[#fff]/15 sm:border-l sm:border-t-0" : ""
                  }`}
                >
                  <div className="flex items-center gap-2.5 text-[#fff]">
                    <Icon aria-hidden="true" className="size-10" strokeWidth={1.7} />
                    
                  </div>
                  <p className="mt-4 text-3xl font-bold leading-none tracking-tight text-[#fff] sm:text-[2rem] lg:text-[2.35rem]">
                    {metric}
                  </p>
                  <span className="text-[0.98rem] font-semibold text-white tracking-normal">
                      {label}
                    </span>
                  <p className="mt-3 max-w-[25ch] text-md leading-6 text-[#fff]/70">
                    {stat.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
