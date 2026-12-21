"use client";

import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  ClipboardList,
  FileText,
  PackageCheck,
  SearchCheck,
  Truck,
} from "lucide-react";
import Heading from "@/components/ui/heading";
import { useHomepageContent } from "./homepage-content";
import { ContactCta } from "./contact-cta";

const steps = [
  { title: "Enquiry", description: "Share your parts list, brands, or delivery needs with our team.", icon: ClipboardList },
  { title: "Quotation", description: "Review clear pricing, availability, and estimated lead times.", icon: FileText },
  { title: "Order Confirmation", description: "We confirm your order details before processing begins.", icon: BadgeCheck },
  { title: "Quality Inspection", description: "Parts are checked against specifications before packing.", icon: SearchCheck },
  { title: "Packaging", description: "Each order is packed securely for safe international transit.", icon: PackageCheck },
  { title: "Dispatch", description: "Your shipment leaves with the required export documents.", icon: Truck },
];

const partnerLogos = [
  { name: "Bosch", src: "/img/brands/our-term-1.webp" },
  { name: "Denso", src: "/img/brands/our-term-2.webp" },
  { name: "Nissan", src: "/img/brands/nissan.svg" },
  { name: "NGK", src: "/img/brands/our-term-4.webp" },
];

export function Operations() {
  const editable = useHomepageContent("operations", null) as any;
  const stepItems = editable?.steps ?? steps;
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(-1);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const updateActiveStep = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section) return;

        const bounds = section.getBoundingClientRect();
        if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) {
          setActiveStep(-1);
          setScrollProgress(0);
          return;
        }

        const progress = Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / (bounds.height * 0.9)));
        setScrollProgress(progress);
        setActiveStep(Math.min(stepItems.length - 1, Math.floor(progress * stepItems.length)));
      });
    };

    updateActiveStep();
    window.addEventListener("scroll", updateActiveStep, { passive: true });
    window.addEventListener("resize", updateActiveStep);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveStep);
      window.removeEventListener("resize", updateActiveStep);
    };
  }, [stepItems.length]);

  return (
    <section ref={sectionRef} className="bg-primary/5 py-20" aria-labelledby="operations-title">
      <div className="container">
        <div id="operations-title">
          <Heading
            eyebrow={editable?.eyebrow ?? "Our Operations"}
            title={editable?.heading ?? "Inside Our Operations"}
            subtitle={editable?.subheading ?? "Our warehouse departments are designed to handle inventory, quality, and shipping with seamless coordination."}
            align="center"
            className="[&>p]:mb-0"
          />
        </div>

        <div
          className="relative mx-auto mt-10 mb-8 grid w-full grid-cols-6 items-center"
          role="group"
          aria-label="Operations workflow progress"
        >
          <span aria-hidden="true" className="absolute left-[8.333%] right-[8.333%] top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#dbe8f5]" />
          <span
            aria-hidden="true"
            className="absolute left-[8.333%] top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary transition-[width] duration-500 ease-out"
            style={{ width: `${scrollProgress * 83.334}%` }}
          />
          {stepItems.map(({ title }: { title: string }, index: number) => (
            <div key={title} className="relative flex justify-center">
              <span
                className={`relative z-10 grid size-8 place-items-center rounded-full border-2 border-white text-[11px] font-bold transition-all duration-300 sm:size-9 sm:text-xs ${index <= activeStep ? "scale-105 bg-primary text-white shadow-[0_0_0_1px_#0760bc,0_4px_12px_rgba(7,96,188,0.25)]" : "bg-white text-[#7d8da3] shadow-[0_0_0_1px_#cbd8e6]"}`}
                aria-label={`${title}${index === activeStep ? ", current step" : ""}`}
              >
                {index + 1}
              </span>
            </div>
          ))}
        </div>

        <ol className="mt-0 grid gap-x-4 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-x-0">
          {stepItems.map(({ title, description }: { title: string; description: string }, index: number) => {
            const icons = [ClipboardList, FileText, BadgeCheck, SearchCheck, PackageCheck, Truck];
            const Icon = icons[index % icons.length];
            return (
            <li
              key={title}
              aria-current={index === activeStep ? "step" : undefined}
              className={`group relative flex min-h-[240px] flex-col border bg-white p-5 shadow-[0_10px_30px_rgba(16,36,74,0.055)] transition-[transform,box-shadow,border-color,background-color] duration-300 hover:z-10 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(7,96,188,0.13)] sm:p-6 xl:min-h-[260px] ${index === activeStep ? "border-0 border-primary bg-[#fbfdff] shadow-[0_16px_36px_rgba(7,96,188,0.16)]" : "border-[#dbe6f1]"} ${index === 0 ? "rounded-xl xl:rounded-l-xl xl:rounded-r-none" : index === steps.length - 1 ? "rounded-xl xl:rounded-r-xl xl:rounded-l-none" : "rounded-xl xl:rounded-none"}`}
            >
              <span aria-hidden="true" className={`absolute -top-[50px] left-1/2 hidden h-[50px] w-px -translate-x-1/2 transition-colors xl:block ${index <= activeStep ? "bg-primary" : "bg-[#cbd8e6]"}`} />
              {/* <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 transition-colors ${index === activeStep ? "bg-primary" : "bg-[#e7eff8]"}`} /> */}
              <div className="flex items-center justify-between">
                <span className={`grid size-12 place-items-center rounded-xl transition-colors ${index === activeStep ? "bg-primary text-white" : "bg-[#edf5fd] text-primary group-hover:bg-primary group-hover:text-white"}`}>
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.8} />
                </span>
                <span className="text-sm font-bold text-[#9aabc0]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-4 pt-2">
                <span className="mb-3 block h-0.5 w-9 rounded-full bg-primary/70" aria-hidden="true" />
                <h3 className="text-lg font-bold text-foreground sm:text-xl">{title}</h3>
                <p className="mt-2 !text-md text-muted-foreground">{description}</p>
              </div>
            </li>
            );
          })}
        </ol>
          <ContactCta />
        {/* <div className="relative mt-12 flex min-w-0 flex-col items-center gap-5 overflow-hidden rounded-lg bg-white px-4 py-6 sm:mt-16 sm:gap-6 sm:px-9 lg:flex-row lg:gap-8">
          <div aria-hidden="true" className="pointer-events-none absolute right-0 -bottom-20 size-56 opacity-40 sm:size-52 lg:size-70">
            <img
              src="/img/home/export-globe.svg"
              alt=""
              className="absolute inset-0 object-contain"
            />
          </div>
          <ul className="relative z-10 flex items-center justify-center -space-x-3" aria-label="Selected aftermarket partners">
            {partnerLogos.map((partner) => (
              <li key={partner.name} className="grid size-14 place-items-center overflow-hidden rounded-full border-2 border-white bg-white p-2 sm:size-16">
                <img src={partner.src} alt={partner.name} width={120} height={64} className="max-h-10 w-full object-contain" />
              </li>
            ))}
          </ul>
          <p className="relative z-10 max-w-xl text-center text-base font-bold text-foreground uppercase sm:text-lg lg:text-left">
            We partner with over 100+ OEM and aftermarket brands worldwide.
          </p>
        </div> */}
      </div>
    </section>
  );
}
