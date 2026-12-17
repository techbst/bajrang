import { ContactForm } from "@/components/company/contact-form";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  Mail,
  MapPin,
  Phone,
  ShieldCheck
} from "lucide-react";
import { Container } from "@/components/common/container";
import { CompanyCta } from "@/components/company/company-cta";
import { SectionEyebrow } from "@/components/common/section-eyebrow";
import companyPages from "@/data/company-pages.json";
import { PartsSearchHero } from "../catalogue/parts-search-hero";

const panel =
  "rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_32px_rgba(16,36,74,0.06)] sm:p-8";

export function AboutOverviewPage() {
  const page = companyPages.whoWeAre;
  const about = companyPages.about;
  const destinations = [
    {
      title: "Who we are",
      description:
        "Learn about our journey, product range, and B2B export focus.",
      href: "/about/who-we-are",
      label: "Our company"
    },
    {
      title: "Recognitions",
      description:
        "Explore our certifications, memberships, and industry credentials.",
      href: "/about/recognitions",
      label: "View credentials"
    },
    {
      title: "Our operations",
      description:
        "See how we coordinate sourcing, checks, packing, and dispatch.",
      href: "/about/hard-workship",
      label: "How we work"
    }
  ];
  return (
    <main className="bg-[#f6f9fc] pb-16 sm:pb-20">
      <section className="relative isolate overflow-hidden bg-slate-950">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(7,96,188,0.48),transparent_55%)]"
        />
        <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-20">
          <div>
            <SectionEyebrow className="text-blue-300">
              Bajrang Auto Parts · Since 2009
            </SectionEyebrow>
            <h1 className="mt-4 max-w-2xl text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Automotive parts supply, built around your business
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              {about.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="bg-primary inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-bold text-white shadow-md shadow-blue-950/30 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Talk to our team <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/brands/hero"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-white/25 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore catalogue
              </Link>
            </div>
          </div>
          <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-white/10 bg-slate-800 sm:min-h-[370px]">
            <Image
              src="/img/home/about-us.png"
              alt="Bajrang Auto Parts export operations"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-sm font-semibold text-white/70">
                GLOBAL B2B SOURCING
              </p>
              <p className="mt-2 text-2xl font-bold text-white">
                From India to the world
              </p>
            </div>
          </div>
        </Container>
      </section>
      <Container className="relative z-10 -mt-5">
        <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_16px_40px_rgba(16,36,74,0.09)] sm:grid-cols-2 sm:p-5 xl:grid-cols-4">
          {page.stats.map((stat) => (
            <div key={stat.label} className="rounded-xl bg-slate-50 px-5 py-4">
              <p className="text-primary text-2xl font-bold tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
      <Container className="pt-14 sm:pt-16">
        <SectionTitle
          eyebrow="Get to know us"
          title="A sourcing partner for the full journey"
        />
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {destinations.map((item, index) => (
            <article
              key={item.href}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_10px_28px_rgba(16,36,74,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(7,96,188,0.12)] sm:p-7"
            >
              <span className="text-primary text-xs font-bold tracking-[0.16em]">
                0{index + 1}
              </span>
              <h2 className="mt-4 text-xl font-bold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">
                {item.description}
              </p>
              <Link
                href={item.href}
                className="text-primary mt-5 inline-flex items-center gap-2 text-sm font-bold"
              >
                {item.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          ))}
        </div>
        <CompanyCta
          title="Need a dependable wholesale parts partner?"
          label="Send a business enquiry"
          eyebrow="Let's work together"
          className="mt-10"
        />
      </Container>
    </main>
  );
}

export function RecognitionsPage() {
  const page = companyPages.recognitions;
  return (
    <main className="bg-[#f6f9fc] pb-16 sm:pb-20">
      <section className="border-b border-slate-200 bg-white">
        <Container className="grid gap-6 py-10 sm:py-14 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <SectionEyebrow>{page.eyebrow}</SectionEyebrow>
            <h1 className="mt-3 max-w-3xl text-3xl leading-tight font-bold tracking-tight text-slate-950 sm:text-4xl">
              {page.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
              {page.intro}
            </p>
          </div>
          <div className="text-primary hidden size-24 place-items-center rounded-3xl bg-blue-50 md:grid">
            <BadgeCheck className="size-12" strokeWidth={1.5} />
          </div>
        </Container>
      </section>
      <Container className="pt-8 sm:pt-10">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {page.items.map((item, index) => (
            <article
              key={item.title}
              className={`${panel} relative overflow-hidden`}
            >
              <span className="absolute top-5 right-5 text-4xl font-bold text-blue-50">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-primary relative grid size-11 place-items-center rounded-xl bg-blue-50">
                <BadgeCheck className="size-5" />
              </span>
              <h2 className="relative mt-5 text-lg font-bold text-slate-900">
                {item.title}
              </h2>
              <p className="relative mt-2 text-sm leading-6 text-slate-600">
                {item.body}
              </p>
            </article>
          ))}
        </div>
        <CompanyCta
          title="Quality is part of the process"
          description="We use documented coordination and quality practices to help keep orders clear from enquiry through dispatch. For current certificate copies and scope details, contact our export team."
          label="Request information"
          eyebrow="Quality & compliance"
          className="mt-8"
        />
      </Container>
    </main>
  );
}

export function HardWorkshipPage() {
  const page = companyPages.hardWorkship;
  return (
    <main className="bg-[#f6f9fc] pb-16 sm:pb-20">
      <section className="overflow-hidden bg-slate-950">
        <Container className="relative py-12 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-10 size-80 rounded-full bg-blue-700/30 blur-3xl"
          />
          <div className="relative max-w-4xl">
            <SectionEyebrow className="text-blue-300">
              {page.eyebrow}
            </SectionEyebrow>
            <h1 className="mt-3 text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {page.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
              {page.intro}
            </p>
          </div>
        </Container>
      </section>
      <Container className="pt-8 sm:pt-10">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {page.steps.map((step, index) => (
            <article key={step.title} className={panel}>
              <span className="text-primary text-xs font-bold tracking-[0.16em]">
                STEP {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-4 text-xl font-bold text-slate-900">
                {step.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {step.body}
              </p>
            </article>
          ))}
        </section>
        <section
          className="mt-14 sm:mt-16"
          aria-labelledby="operations-gallery-title"
        >
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between sm:pb-6">
            <div className="max-w-2xl">
              <SectionEyebrow>Inside Bajrang</SectionEyebrow>
              <h2
                id="operations-gallery-title"
                className="mt-2 text-2xl leading-tight font-bold tracking-tight text-slate-950 sm:text-3xl"
              >
                The people and process behind every shipment
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
                From organized warehouse work to customer coordination, each
                step is handled by a team focused on accurate, export-ready
                orders.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600 sm:justify-end">
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">
                Warehouse
              </span>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">
                Quality checks
              </span>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">
                Export support
              </span>
            </div>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-12">
            <figure className="group relative min-h-[300px] overflow-hidden rounded-2xl bg-slate-200 shadow-[0_12px_30px_rgba(16,36,74,0.08)] sm:min-h-[420px] lg:col-span-7 lg:row-span-2">
              <Image
                src="/img/home/why-choose.webp"
                alt="Team handling and organizing automotive parts in the warehouse"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <span className="text-xs font-bold tracking-[0.16em] text-blue-200 uppercase">
                  Warehouse operations
                </span>
                <p className="mt-2 text-xl font-bold text-white sm:text-2xl">
                  Organized handling, from stock to shipment
                </p>
              </figcaption>
            </figure>
            <figure className="group relative min-h-[220px] overflow-hidden rounded-2xl bg-slate-200 shadow-[0_12px_30px_rgba(16,36,74,0.06)] sm:min-h-[260px] lg:col-span-5">
              <Image
                src="/img/home/form_sbu.webp"
                alt="Bajrang Auto Parts team preparing products for customers"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <span className="text-xs font-bold tracking-[0.15em] text-blue-200 uppercase">
                  Order preparation
                </span>
                <p className="mt-1.5 text-lg font-bold text-white">
                  Careful checks and export packing
                </p>
              </figcaption>
            </figure>
            <figure className="group relative min-h-[220px] overflow-hidden rounded-2xl bg-slate-200 shadow-[0_12px_30px_rgba(16,36,74,0.06)] sm:min-h-[260px] lg:col-span-5">
              <Image
                src="/img/home/center-image.webp"
                alt="Bajrang Auto Parts export team coordinating customer orders"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <span className="text-xs font-bold tracking-[0.15em] text-blue-200 uppercase">
                  Customer coordination
                </span>
                <p className="mt-1.5 text-lg font-bold text-white">
                  Clear communication at every step
                </p>
              </figcaption>
            </figure>
          </div>
        </section>
        <CompanyCta
          title="Have a sourcing or shipment requirement?"
          label="Talk to our team"
          eyebrow="Let's work together"
        />
      </Container>
    </main>
  );
}

export function ContactPage({
  sourceCart,
  part
}: {
  sourceCart: boolean;
  part?: string;
}) {
  const page = companyPages.contact;
  return (
    <main className="bg-[#f6f9fc] pb-12 sm:pb-16">
      <PartsSearchHero />
      <section className="border-b border-blue-100">
        <Container className="pt-28 pb-10 text-center">
          <SectionEyebrow>{page.eyebrow}</SectionEyebrow>
          <h1 className="mt-2  text-2xl leading-tight font-bold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            {page.title}
          </h1>
          <p className="mt-3  text-base leading-7 text-slate-600">
            {page.intro}
          </p>
        </Container>
      </section>
      <Container className="pt-8 sm:pt-10">
        <div className="grid items-start gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:gap-10">
          <section
            className="grid gap-3 sm:grid-cols-2 xl:grid-cols-2 xl:gap-4"
            aria-label="Contact details"
          >
            <ContactCard
              icon={<MapPin className="size-[18px]" />}
              title="Registered office"
            >
              {page.address}
            </ContactCard>
            <ContactCard
              icon={<Phone className="size-[18px]" />}
              title="Call our team"
            >
              {page.phones.map((phone) => (
                <a
                  key={phone}
                  className="hover:text-primary block text-sm leading-6 text-slate-600"
                  href={`tel:${phone.replaceAll(" ", "")}`}
                >
                  {phone}
                </a>
              ))}
            </ContactCard>
            <ContactCard
              icon={<Mail className="size-[18px]" />}
              title="Email us"
            >
              {page.emails.map((email) => (
                <a
                  key={email}
                  className="hover:text-primary block text-sm break-all text-slate-600"
                  href={`mailto:${email}`}
                >
                  {email}
                </a>
              ))}
            </ContactCard>
            <ContactCard
              icon={<Clock3 className="size-[18px]" />}
              title="Business hours"
            >
              {page.hours}
              <p className="mt-1 text-slate-600">{page.closed}</p>
            </ContactCard>
          </section>
          <section className={`${panel} p-5 sm:p-6 lg:p-7`}>
            <SectionEyebrow>Business enquiries</SectionEyebrow>
            <h2 className="mt-2 text-xl font-bold text-slate-950 sm:text-2xl">
              Send us your requirement
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Include part numbers, vehicle or product category, quantities, and
              destination country so we can respond with relevant information.
            </p>
            <ContactForm sourceCart={sourceCart} part={part} />
          </section>
        </div>
      </Container>
    </main>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <SectionEyebrow>{eyebrow}</SectionEyebrow>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}
function ContactCard({
  icon,
  title,
  children
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_8px_20px_rgba(16,36,74,0.045)] transition-shadow hover:shadow-[0_14px_28px_rgba(16,36,74,0.08)] sm:gap-4 sm:p-5">
      <span className="text-white grid size-10 shrink-0 place-items-center rounded-lg bg-primary sm:size-11">
        {icon}
      </span>
      <div className="min-w-0">
        <h2 className="text-base leading-6 font-semibold text-slate-900">
          {title}
        </h2>
        <div className="mt-1.5 space-y-1 text-sm leading-6 text-slate-600">
          {children}
        </div>
      </div>
    </article>
  );
}
function Field({
  label,
  name,
  placeholder,
  type = "text",
  required = false
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-700">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="focus:border-primary focus:ring-primary/15 h-11 min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2"
      />
    </label>
  );
}
