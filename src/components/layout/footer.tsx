"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/common/container";
import { BrandLogo } from "@/components/common/brand-logo";
import { siteConfig } from "@/config/site";
import { SocialIcons } from "@/components/common/socialmedia";
import { CountryMarquee } from "@/components/home/country-marquee";
import type { CountryOption } from "@/data/countries";
import { countryOptions } from "@/data/countries";
import { ShieldCheck, Globe2, Handshake } from "lucide-react";
import { useEffect, useState } from "react";
import { DEFAULT_SITE_SETTINGS } from "@/components/navigation/site-settings";
const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Recognitions", href: "/recognitions" },
  { label: "Contact Us", href: "/contact" },
  { label: "Car Spare Parts", href: "/catalogue?category=car" },
  { label: "Motorcycle Spare Parts", href: "/catalogue?category=motorcycle" },
  { label: "Truck & HCV Parts", href: "/catalogue?category=truck" },
  { label: "Become a Supplier", href: "#" }
];

const policyLinks = [
  { label: "Return Policy", href: "/return-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Terms Of Use", href: "/terms-of-use" },
  { label: "Buyers Policy", href: "/buyers-policy" },
  { label: "Sellers Policy", href: "/sellers-policy" }
];

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Genuine & Trusted Products",
    description: "Authentic and certified spare parts to ensure reliability."
  },
  {
    icon: Globe2,
    title: "Global Supply Network",
    description:
      "Trusted by businesses across the USA, Europe, Asia, and the Middle East."
  },
  {
    icon: Handshake,
    title: "Trusted by B2B Clients",
    description:
      "Long-term partnerships built on trust, transparency, and consistency."
  }
];

export function Footer() {
  const [editable, setEditable] = useState<any>(null);
  useEffect(() => {
    const backend =
      process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";
    fetch(`${backend.replace(/\/$/, "")}/api/v1/footer`, { cache: "no-store" })
      .then((response) => response.json())
      .then((result) => {
        if (result?.data?.footer) setEditable(result.data.footer);
      })
      .catch((error) => console.error("Footer content request failed", error));
  }, []);
  const links = editable?.quickLinks ?? quickLinks;
  const policies = editable?.policyLinks ?? policyLinks;
  const trusts = editable?.trustPoints ?? trustPoints;
  const settings = editable?.siteSettings ?? DEFAULT_SITE_SETTINGS;
  return (
    <footer className="relative overflow-hidden bg-linear-to-b from-[#0066A8] to-[#004877] text-white">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 h-full w-full object-cover opacity-[0.1]"
      >
        <source src="/img/video/bg-1.mp4" type="video/mp4" />
      </video>

      <section
        className="relative bg-[#171717]"
        aria-label="Why customers trust Bajrang Auto Parts"
      >
        <div className="container grid gap-8 sm:grid-cols-3">
          {trusts.map((point: any, index: number) => (
            <div
              key={point.title ?? index}
              className="flex gap-4 border-r border-white/10 py-8 last:border-r-0 lg:gap-5"
            >
              <div className="bg-primary flex min-w-[72px] items-center justify-center rounded-lg">
                <ShieldCheck
                  className="size-9 text-white"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>
              <div>
                <h2 className="!text-md leading-tight font-bold text-white uppercase">
                  {point.title}
                </h2>
                <p className="mt-1 max-w-[80%] text-sm text-white/90 sm:text-sm">
                  {point.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Container className="relative grid items-start gap-x-8 gap-y-9 py-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1.2fr)_minmax(0,0.85fr)_minmax(0,0.85fr)] lg:gap-x-10 lg:py-14">
        <div className="min-w-0">
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            className="inline-block max-w-full"
          >
            {editable?.footerLogo ? (
              <Image
                src={editable.footerLogo}
                alt={siteConfig.name}
                width={560}
                height={160}
                className="h-auto w-[280px] max-w-full sm:w-[340px]"
              />
            ) : (
              <BrandLogo inverse />
            )}
          </Link>
          <p className="mt-4 max-w-sm text-base text-white/90">
            {editable?.description ??
              "Bajrang Auto Parts supplies genuine and aftermarket automotive parts from India to wholesalers and distributors in over 50 countries."}
          </p>
          <div className="mt-5 flex gap-5 text-base sm:text-lg">
            <MapPin aria-hidden="true" className="mt-1 size-6 shrink-0" />
            <p>
              {editable?.address ??
                "Khasra No. 579, 585, 588, 595, 600, 607, Near DJB Office, Kadipur Village, Delhi-110036, India"}
            </p>
          </div>
          <SocialIcons
            wrapperClassName="mt-5 flex-wrap gap-2"
            itemClassName="size-9 transition bg-white text-primary hover:bg-black hover:text-[#fff]"
            iconClassName="size-3.5"
          />
        </div>

        <div className="min-w-0">
          <h3 className="!text-xl font-bold">
            {editable?.contactHeading ?? "Need Help? Contact Us"}
          </h3>
          <div className="mt-5 space-y-5 text-base">
            <div className="flex gap-4">
              <Phone aria-hidden="true" className="mt-1 size-6 shrink-0" />
              <p className="font-light">
                {editable?.contactHours ?? "Call Us Between 10 AM - 7 PM"}
                <br />
                <a
                  className="mt-2 inline-block !text-xl font-bold"
                  href={`tel:${editable?.phone ?? "+919718346347"}`}
                >
                  {editable?.phone ?? "+91-9718346347"}
                </a>
              </p>
            </div>
            <a
              href={`https://wa.me/${String(editable?.whatsapp ?? "9810772076").replace(/\D/g, "")}`}
              className="group flex w-fit items-start gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Image
                src="/img/whatsapp.svg"
                alt=""
                width={36}
                height={36}
                className="size-9 shrink-0"
              />
              <span>
                <span className="block font-bold group-hover:underline">
                  Chat with us on WhatsApp
                </span>
                <span className="mt-1 block font-light">
                  {editable?.whatsapp ?? "9810772076"}
                </span>
              </span>
            </a>
            <div className="flex gap-4">
              <Mail aria-hidden="true" className="mt-1 size-6 shrink-0" />
              <p className="font-light">
                <span className="font-bold">Email</span>
                <br />
                <a
                  className="mt-1 inline-block break-all"
                  href={`mailto:${editable?.email ?? "exports@bajrangautoparts.in"}`}
                >
                  {editable?.email ?? "exports@bajrangautoparts.in"}
                </a>
              </p>
            </div>
          </div>
        </div>

        <FooterLinks title="Quick Links" links={links} />
        <FooterLinks title="Policy" links={policies} />
      </Container>

      <CountryMarquee
        variant="footer"
        countries={
          Array.isArray(editable?.flags)
            ? editable.flags.map((country: CountryOption | string) => {
                const code =
                  typeof country === "string" ? country : country.code;
                const match = countryOptions.find(
                  (option) =>
                    option.code.toLowerCase() === String(code).toLowerCase()
                );
                return {
                  name:
                    match?.name ??
                    (typeof country === "string" ? country : country.name),
                  code: String(code).toLowerCase()
                };
              })
            : undefined
        }
      />

      <div className="relative pb-5">
        <div className="text-md border-t border-white/20 pt-5 text-center">
          &copy;{" "}
          {(
            editable?.copyright ??
            "Copyright {year} | All Rights Reserved | Bajrang Auto Parts Pvt. Ltd."
          ).replace("{year}", String(new Date().getFullYear()))}
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({
  title,
  links
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <nav aria-label={title}>
      <h3 className="!text-xl font-bold">{title}</h3>
      <ul className="mt-5 space-y-3 text-base">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              className="font-light transition hover:text-white/75"
              href={link.href}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
