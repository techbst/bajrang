"use client";

import Link from "next/link";
import {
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
    <section className="bg-primary/5 py-20">
      <div className="container-narrow container">
        {/* Heading */}
        <Heading eyebrow={eyebrow ?? categoryData.eyebrow} title={heading ?? categoryData.title} subtitle={subheading ?? categoryData.subtitle} />

        {/* Cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {(cards ?? fallbackCards).map((card: any) => (
            <Link
              href={card.href}
              key={card.title}
              className="group flex min-h-32 flex-col overflow-hidden rounded-lg border border-border bg-card transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_45px_rgba(7,96,188,0.12)]"
            >
              <div className="relative flex h-28 w-full items-center justify-center overflow-hidden bg-white p-4 sm:h-32">
                <span className="size-full text-primary transition-transform duration-500 group-hover:scale-105">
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
              </div>
              <div className="flex min-h-12 items-center justify-center bg-primary/5 px-3 py-2 text-center text-sm font-semibold text-foreground transition-colors group-hover:bg-primary/10">
                {card.title}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
