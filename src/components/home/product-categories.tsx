"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Heading from "../ui/heading";
import { useHomepageContent } from "./homepage-content";

const productCategories = [
  {
    title: "4 Wheeler Vehicle",
    image: "/img/home/car-spare-parts.webp",
    href: "/catalogue?category=car"
  },
  {
    title: "2 Wheeler Vehicle",
    image: "/img/home/bike-spare-parts.webp",
    href: "/catalogue?category=motorcycle"
  },
  {
    title: "HCV Vehicle",
    image: "/img/home/hcv-spare-parts.webp",
    href: "/catalogue?category=truck"
  }
];

export function ProductCategories() {
  const editable = useHomepageContent("category", null) as any;
  const cards = editable?.cards ?? productCategories;
  return (
    <section className="bg-white py-20">
      <div className="container-narrow container">
        <Heading
          eyebrow={editable?.eyebrow ?? "What We Offer"}
          title={editable?.heading ?? "Explore Product Categories"}
          subtitle={editable?.subheading ?? "Discover the right solutions designed to help your business grow, perform better, and achieve more."}
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {cards.map((category: any) => (
            <Link
              key={category.title}
              href={category.href}
              className="group relative aspect-[5/5] overflow-hidden rounded-2xl"
            >
              <Image
                src={category.image}
                alt={category.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-5 p-6 md:p-7">
                <div className="max-w-[75%] text-xl font-semibold text-white md:text-2xl">
                  {category.title}
                </div>
                <div className="group-hover:bg-primary flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition-all duration-300 group-hover:text-white">
                  <ArrowUpRight size={21} strokeWidth={1.8} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
