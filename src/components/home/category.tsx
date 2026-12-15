"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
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
import Image from "next/image";
import { categoryData } from "@/data/home/category";
import Heading from "../ui/heading";
import { useHomepageContent } from "./homepage-content";
import { Button } from "../ui/button";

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
    <>
    <section className="bg-primary/5 pt-8 pb-20">
      <div className="container-narrow container">
        {/* Heading */}
        <Heading eyebrow={eyebrow ?? categoryData.eyebrow} title={heading ?? categoryData.title} subtitle={subheading ?? categoryData.subtitle} />

        {/* Cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 hidden">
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
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {categoryData.showcase.map((card) => (
            <Link key={card.title} href={card.href} className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white p-3 shadow-[0_8px_24px_rgba(15,75,130,0.08)] transition hover:-translate-y-1 hover:shadow-lg sm:p-4">
              <div className="relative h-30 overflow-hidden sm:h-40">
                <Image src={card.image} alt={card.title} fill sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw" className="object-contain p-2 transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="flex items-center justify-between gap-2 pt-4 text--[0.8rem] font-semibold leading-tight text-[#09285d] sm:text-[1.1rem]">
                <span>{card.title}</span>
                <span className="grid size-4 min-w-[24px] place-items-center rounded-full bg-[#161616] text-white transition sm:size-8 sm:min-w-[32px]">
                <ArrowUpRight className="size-3 sm:size-3" />
              </span>
              </div>
            </Link>
          ))}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-blue-100 bg-primary to-white p-4 text-center shadow-[0_8px_24px_rgba(15,75,130,0.08)] sm:p-5">
            <span className="mb-4 text-4xl leading-none text-white" aria-hidden="true">▦</span>
            <h3 className="text-[1.2rem] font-bold leading-tight text-[#fff] sm:text-[1.2rem]">{categoryData.explore.title}</h3>
            {/* <p className="mt-2 max-w-56 text-sm leading-5 text-slate-600">{categoryData.explore.description}</p> */}
            <Button asChild className="group ">
            <Link
              href={categoryData.explore.href}
              className="mt-6 bg-white !text-primary hover:!text-white group-hover:!text-white transition-colors"
            >
              View All <ArrowRightIcon className="size-4" />
            </Link>
          </Button>
           
          </div>
        </div>
      </div>
    </section>
   
    </>
  );
}
