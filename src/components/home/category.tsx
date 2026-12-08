"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CarFront,
  Cog,
  Disc3,
  GitBranch,
  Package,
  Settings2,
  Thermometer,
  Zap
} from "lucide-react";
import { categoryData } from "@/data/home/category";
import Heading from "../ui/heading";
import { useHomepageContent } from "./homepage-content";

const categoryIcons = {
  body: CarFront,
  engine: Cog,
  suspension: Settings2,
  braking: Disc3,
  electrical: Zap,
  cooling: Thermometer,
  transmission: GitBranch,
  accessories: Package
} as const;

export default function Category() {
  const editable = useHomepageContent("partsCategory", null) as any;
  const { eyebrow, heading, subheading, cards } = editable ?? {};
  const fallbackCards = categoryData.cards;

  return (
    <section className="bg-white py-20">
      <div className="container-narrow container">
        {/* Heading */}
        <Heading eyebrow={eyebrow ?? categoryData.eyebrow} title={heading ?? categoryData.title} subtitle={subheading ?? categoryData.subtitle} />

        {/* Cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {(cards ?? fallbackCards).map((card: any) => (
            <Link
              href={card.href}
              key={card.title}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl"
            >
              <div className="from-primary/[0.08] group-hover:from-primary/[0.16] absolute inset-0 bg-gradient-to-br via-white to-slate-50 transition-colors duration-300" />
              <div className="relative flex h-full flex-col p-4 sm:p-5">
                <span className="text-primary group-hover:text-primary flex min-h-0 flex-1 items-center justify-center transition-colors">
                  {(() => {
                    const Icon =
                      categoryIcons[card.icon as keyof typeof categoryIcons] ??
                      Package;
                    return (
                      <Icon
                        aria-hidden="true"
                        className="size-full"
                        strokeWidth={1.8}
                      />
                    );
                  })()}
                </span>
                <div className="flex items-end justify-between gap-2">
                  <div className="max-w-[78%] text-sm font-semibold text-slate-900 sm:text-base md:text-lg">
                    {card.title}
                  </div>

                  <div
                    aria-label={`View ${card.title}`}
                    className="group-hover:border-primary group-hover:bg-primary flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-all duration-300 group-hover:text-white sm:h-9 sm:w-9"
                  >
                    <ArrowUpRight size={17} strokeWidth={1.8} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
