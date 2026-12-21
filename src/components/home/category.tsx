"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRight,
} from "lucide-react";
import { categoryData } from "@/data/home/category";
import Heading from "../ui/heading";
import { useHomepageContent } from "./homepage-content";
import { Button } from "../ui/button";

export default function Category() {
  const editable = useHomepageContent("partsCategory", null) as any;
  const { eyebrow, heading, subheading, cards, showcase, explore } =
    editable ?? {};
  const categoryCards = showcase ?? cards ?? categoryData.showcase;
  const exploreContent = explore ?? categoryData.explore;

  return (
    <>
      <section className="bg-primary/5 pt-8 pb-20">
        <div className="container-narrow container">
          {/* Heading */}
          <Heading
            eyebrow={eyebrow ?? categoryData.eyebrow}
            title={heading ?? categoryData.title}
            subtitle={subheading ?? categoryData.subtitle}
          />

        </div>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {categoryCards.map((card: any) => (
              <Link
                key={card.title}
                href={card.href}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white p-3 shadow-[0_8px_24px_rgba(15,75,130,0.08)] transition hover:-translate-y-1 hover:shadow-lg sm:p-4"
              >
                <div className="relative h-30 overflow-hidden sm:h-40">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="text--[0.8rem] flex items-center justify-between gap-2 pt-4 leading-tight font-semibold text-[#09285d] sm:text-[1.1rem]">
                  <span>{card.title}</span>
                  <span className="grid size-4 min-w-[24px] place-items-center rounded-full bg-[#161616] text-white transition sm:size-8 sm:min-w-[32px]">
                    <ArrowUpRight className="size-3 sm:size-3" />
                  </span>
                </div>
              </Link>
            ))}
            <div className="bg-primary flex flex-col items-center justify-center rounded-2xl border border-blue-100 to-white p-4 text-center shadow-[0_8px_24px_rgba(15,75,130,0.08)] sm:p-5">
              <span
                className="mb-4 text-4xl leading-none text-white"
                aria-hidden="true"
              >
                ▦
              </span>
              <h3 className="text-[1.2rem] leading-tight font-bold text-[#fff] sm:text-[1.2rem]">
                {exploreContent.title}
              </h3>
              <p className="mt-2 max-w-56 text-sm leading-5 text-white/80">
                {exploreContent.description}
              </p>
              <Button asChild className="group">
                <Link
                  href={exploreContent.href}
                  className="!text-primary mt-6 bg-white transition-colors group-hover:!text-white hover:!text-white"
                >
                  {exploreContent.linkText ?? "View All"}{" "}
                  <ArrowRightIcon className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
