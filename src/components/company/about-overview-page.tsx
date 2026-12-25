import Image from "next/image";
import {
  ArrowDownRight,
  ArrowRight,
  Cog,
  Eye,
  Gauge,
  Handshake,
  HeartHandshake,
  MessageCircle,
  TrendingUp,
  Package,
  ShieldCheck,
  Target,
  Truck
} from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionEyebrow } from "@/components/common/section-eyebrow";
import { PartsSearchHero } from "@/components/catalogue/parts-search-hero";
import { AboutReveal, JourneyProgress } from "./about-motion";

const categories = [
  {
    name: "Genuine Automotive Spare Parts",
    image: "/img/home/categories/engine.webp",
    alt: "Automotive engine components"
  },
  {
    name: "OEM Automotive Spare Parts",
    image: "/img/home/categories/transmission.webp",
    alt: "Automotive transmission components"
  },
  {
    name: "Aftermarket Automotive Spare Parts",
    image: "/img/home/categories/breaking.webp",
    alt: "Automotive brake components"
  },
  {
    name: "Two-Wheeler and Three-Wheeler Spare Parts",
    image: "/img/home/bike-spare-parts.webp",
    alt: "Two-wheeler spare parts"
  },
  {
    name: "Heavy Commercial Vehicle Spare Parts",
    image: "/img/home/hcv-spare-parts.webp",
    alt: "Heavy commercial vehicle spare parts"
  },
  {
    name: "Automotive Lubricants",
    image: "/img/home/categories/accessories.webp",
    alt: "Automotive accessories and supplies"
  },
  {
    name: "Automotive Batteries",
    image: "/img/home/categories/electric.webp",
    alt: "Automotive electrical components"
  },
  {
    name: "Automotive Tyres",
    image: "/img/home/categories/tyres.webp",
    alt: "Automotive tyres"
  }
];
const principles = [
  { title: "Dependable Sourcing", icon: ShieldCheck },
  { title: "Consistent Product Specifications", icon: Cog },
  { title: "Efficient Order Coordination", icon: Package },
  { title: "Clear Communication", icon: MessageCircle }
];
const values = [
  {
    title: "Integrity",
    text: "Building trust through transparent communication and ethical business practices.",
    icon: Handshake
  },
  {
    title: "Quality Focus",
    text: "Prioritizing product specifications and customer requirements.",
    icon: ShieldCheck
  },
  {
    title: "Reliability",
    text: "Supporting dependable sourcing and export coordination.",
    icon: Gauge
  },
  {
    title: "Partnership",
    text: "Building long-term relationships through mutual growth and commitment.",
    icon: HeartHandshake
  },
  {
    title: "Continuous Improvement",
    text: "Expanding our capabilities to meet changing international market requirements.",
    icon: TrendingUp
  }
];
const credentials = [
  { src: "/img/home/cert-1.webp", alt: "Directorate General of Foreign Trade" },
  { src: "/img/home/cert-2.webp", alt: "Intellectual Property India" },
  {
    src: "/img/home/cert-4.webp",
    alt: "Authorised Economic Operator, Indian Customs"
  },
  {
    src: "/img/home/cert-5.webp",
    alt: "Federation of Indian Export Organisations"
  },
  { src: "/img/home/cert-6.webp", alt: "Micro, Small and Medium Enterprises" },
  { src: "/img/home/cert-7.webp", alt: "Indian Industries Association" },
  { src: "/img/home/cert-8.webp", alt: "Infomedia 18" }
];

export function AboutOverviewPage() {
  return (
    <>
      <section className="relative isolate min-h-[290px] bg-[#071f3d] py-12">
        <Image
          width="1920"
          height="300"
          alt="bg"
          src="/img/home/hero.webp"
          className="absolute inset-0 -z-20 size-full object-cover object-[center_40%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,10,25,0.98)_0%,rgba(2,10,25,0.88)_42%,rgba(2,10,25,0.3)_100%)]"
        />
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_300px] lg:gap-16">
            <div>
              <p className="text-primary inline-flex items-center gap-3 text-xs font-bold uppercase">
                Bajrang Auto Parts
                <span
                  aria-hidden="true"
                  className="h-px w-8 shrink-0 bg-[#0760bc]"
                ></span>
              </p>

              <h1 className="mt-1 text-2xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-4xl">
                Your Trusted Global Spare Parts Export Partner
              </h1>
              <div className="brand_desc mt-2 text-base leading-8 text-white/70">
                <p>
                  Bajrang Auto Parts Pvt. Ltd. is an India-based B2B exporter
                  supplying Genuine, OEM, and aftermarket automotive spare
                  parts, lubricants, tyres, and batteries to international
                  importers, wholesalers, distributors, and automotive
                  businesses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16" aria-labelledby="about-intro-title">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <AboutReveal>
            <SectionEyebrow>About Bajrang Auto Parts</SectionEyebrow>
            <h1
              id="about-intro-title"
              className="mt-4 max-w-2xl text-3xl leading-tight font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl"
            >
              Your Global B2B Partner for Automotive Spare Parts
            </h1>
            <p className="text-primary mt-4 text-base leading-7 font-semibold sm:text-lg">
              Bulk Automotive Exports. Comprehensive Product Range. Trusted
              Business Partnerships.
            </p>
            <div className="mt-6 max-w-2xl space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
              <p>
                Bajrang Auto Parts Pvt. Ltd. is an India-based B2B exporter
                specializing in the bulk supply of automotive spare parts and
                related products to international importers, wholesalers,
                distributors, dealers, and automotive trading companies.
              </p>
              <p>
                We offer a comprehensive range of Genuine, OEM, and aftermarket
                automotive spare parts for two-wheelers, three-wheelers,
                passenger vehicles, and heavy commercial vehicles (HCVs). Our
                portfolio also includes automotive lubricants, tyres, and
                batteries, enabling our business partners to source multiple
                product categories through one export partner.
              </p>
              <p>
                Our business is built around the requirements of the global
                automotive trade, with a focus on product sourcing, bulk order
                coordination, reliable service, and long-term B2B relationships.
                We do not serve individual retail customers; our operations are
                dedicated to meeting the sourcing requirements of businesses.
              </p>
            </div>
          </AboutReveal>
          <AboutReveal delay={0.12} className="relative lg:pl-5">
            <div className="relative aspect-[1.12/1] min-h-[340px] overflow-hidden rounded-lg bg-slate-100 sm:aspect-[1.18/1]">
              <Image
                src="/img/home/why-choose.webp"
                alt="Warehouse team coordinating automotive parts for export"
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.025]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 to-transparent p-5 pt-20 sm:p-7 sm:pt-24">
                <p className="text-xs font-bold tracking-[0.18em] text-white/80 uppercase">
                  B2B Export Partner
                </p>
                <p className="mt-2 max-w-sm text-xl leading-snug font-semibold text-white sm:text-2xl">
                  Supporting the work behind every order.
                </p>
              </div>
            </div>
            <div className="absolute -right-2 -bottom-5 hidden items-center gap-3 bg-white px-5 py-4 shadow-lg ring-1 ring-slate-200 sm:flex lg:right-0">
              <span className="bg-primary grid size-10 place-items-center rounded-md text-white">
                <Truck className="size-5" />
              </span>
              <span className="text-sm font-bold tracking-wide text-slate-800">
                WHOLESALE · EXPORT · PARTNERSHIP
              </span>
            </div>
          </AboutReveal>
        </Container>
      </section>

      <section
        className="bg-primary relative py-16 text-white sm:py-20 lg:py-24"
        aria-labelledby="journey-title"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 z-1 h-full w-full object-cover opacity-[0.2]"
        >
          <source src="/img/video/bg-1.mp4" type="video/mp4" />
        </video>
        <Container className="relative z-1">
          <AboutReveal className="max-w-3xl">
            <SectionEyebrow className="text-white">Our Journey</SectionEyebrow>
            <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              From 100 Sq. M. to 165,000 Sq. Ft.
            </h2>
            <p className="mt-5 text-base leading-7 text-white/90">
              Our journey began in a modest 100-square-metre space in Delhi.
              Today, we have grown to a 165,000-square-foot warehouse facility,
              reflecting our commitment to expanding our operations and
              supporting the evolving needs of international automotive
              businesses.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
              This growth represents our continued focus on building supply
              capabilities, broadening our product portfolio, and strengthening
              our relationships with global trade partners.
            </p>
          </AboutReveal>
          <div className="relative mt-12 grid gap-8 sm:grid-cols-2 sm:gap-12 lg:mt-16 lg:gap-20">
            {/* <JourneyProgress /> */}
            <AboutReveal className="relative z-10 border-t border-white/20 pt-5 sm:border-t-0 sm:pt-0">
              <p className="text-xs font-bold tracking-[0.18em] text-blue-300 uppercase">
                The Beginning · Delhi
              </p>
              <p className="mt-4 text-5xl leading-none font-bold tracking-tight tabular-nums sm:text-6xl lg:text-7xl">
                100{" "}
                <span className="text-2xl text-white/90 sm:text-3xl">
                  Sq. M.
                </span>
              </p>
              <p className="text-md mt-4 max-w-sm leading-6 text-white/90">
                A modest starting space and a commitment to serve automotive
                businesses.
              </p>
            </AboutReveal>
            <AboutReveal
              delay={0.14}
              className="relative z-10 border-t border-white/20 pt-5 sm:border-t-0 sm:pt-0"
            >
              <p className="text-xs font-bold tracking-[0.18em] text-blue-300 uppercase">
                Today · Warehouse Facility
              </p>
              <p className="mt-4 text-5xl leading-none font-bold tracking-tight tabular-nums sm:text-6xl lg:text-7xl">
                165,000{" "}
                <span className="text-2xl text-white/90 sm:text-3xl">
                  Sq. Ft.
                </span>
              </p>
              <p className="text-md mt-4 max-w-sm leading-6 text-white/90">
                A larger operation built to support the evolving needs of global
                trade partners.
              </p>
            </AboutReveal>
          </div>
          <AboutReveal className="relative mt-12 h-52 overflow-hidden sm:h-72 lg:mt-16 lg:h-[26rem]">
            <Image
              src="/img/about/warehouse.webp"
              alt="Warehouse storage and automotive order handling"
              fill
              sizes="100vw"
              className="rounded-lg object-cover"
            />
          </AboutReveal>
        </Container>
      </section>

      <section className="pt-20" aria-labelledby="commitment-title">
        <Container>
          <AboutReveal>
            <div className="mx-auto grid w-full max-w-[1920px] overflow-hidden bg-[#fff] lg:min-h-[350px] lg:grid-cols-2">
              <div className="relative min-h-[220px] overflow-hidden sm:min-h-[280px] lg:min-h-[350px]">
                <Image
                  src="/img/about/our-commitment.webp"
                  alt="Built Around Your Business Requirements"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="rounded-lg object-cover object-[78%_center]"
                />
              </div>

              <div className="flex flex-col justify-center px-6 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10 xl:px-14">
                <SectionEyebrow className="text-primary">
                  Our Commitment
                </SectionEyebrow>
                <h2
                  id="commitment-title"
                  className="mt-3 text-2xl leading-tight font-bold tracking-tight sm:text-3xl"
                >
                  Built Around Your Business Requirements
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                  We understand the importance of dependable sourcing,
                  consistent product specifications, efficient order
                  coordination, and clear communication in international B2B
                  trade. Our goal is to build long-term partnerships by
                  understanding our customers&apos; business requirements and
                  supporting their supply needs.
                </p>

                <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-2">
                  {principles.map(({ title, icon: Icon }, index) => (
                    <li
                      key={title}
                      className={`flex min-w-0 items-center gap-2.5 sm:gap-3`}
                    >
                      <Icon
                        aria-hidden="true"
                        className="text-primary size-6 shrink-0 sm:size-7"
                        strokeWidth={1.8}
                      />
                      <span className="text-xs leading-snug font-semibold text-black sm:text-sm">
                        {title}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AboutReveal>
        </Container>
      </section>

      <section className="pt-10" aria-label="Mission and vision">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-0">
            <AboutReveal className="relative overflow-hidden rounded-l-lg border border-slate-200 bg-slate-200 p-7 sm:p-10 lg:p-12">
              <Target className="text-primary size-7" />
              <SectionEyebrow className="text-primary mt-6">
                Our Mission
              </SectionEyebrow>
              <h2 className="mt-3 text-2xl leading-tight font-bold sm:text-3xl">
                Supporting Global Automotive Businesses
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                To supply global automotive businesses with a comprehensive
                range of automotive spare parts and related products through
                quality-focused sourcing, dependable service, and efficient
                export coordination.
              </p>
              <span
                aria-hidden="true"
                className="absolute right-6 bottom-2 text-8xl font-bold text-white/[0.04]"
              >
                01
              </span>
            </AboutReveal>
            <AboutReveal
              delay={0.1}
              className="relative overflow-hidden rounded-r-lg border border-slate-200 bg-slate-950 p-7 sm:p-10 lg:p-12"
            >
              <Eye className="text-primary size-7" />
              <SectionEyebrow className="mt-6">Our Vision</SectionEyebrow>
              <h2 className="mt-3 text-2xl leading-tight font-bold text-white sm:text-3xl">
                Building Lasting Global Partnerships
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                To become a preferred global sourcing partner for automotive
                importers, wholesalers, distributors, and dealers by expanding
                our product range, strengthening our supply capabilities, and
                building lasting international business relationships.
              </p>
              <span
                aria-hidden="true"
                className="absolute right-6 bottom-2 text-8xl font-bold text-slate-900/[0.035]"
              >
                02
              </span>
            </AboutReveal>
          </div>
        </Container>
      </section>

      <section
        className="bg-white py-16 sm:py-20 lg:py-24"
        aria-labelledby="values-title"
      >
        <Container>
          <AboutReveal className="max-w-2xl">
            <SectionEyebrow>What Drives Us</SectionEyebrow>
            <h2
              id="values-title"
              className="mt-4 text-3xl leading-tight font-bold tracking-tight text-slate-950 sm:text-4xl"
            >
              The Values Behind Every Partnership
            </h2>
          </AboutReveal>
          <div className="mt-9 grid gap-x-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-5">
            {values.map(({ title, text, icon: Icon }, index) => (
              <AboutReveal
                key={title}
                delay={index * 0.055}
                className="border-b border-slate-200 py-5 sm:py-6"
              >
                <div className="bg-primary flex size-14 items-center justify-center rounded-lg">
                  <Icon className="size-8 text-white" strokeWidth={1.7} />
                </div>
                <h3 className="mt-5 text-lg leading-snug font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="text-md mt-2 leading-6 text-slate-600">{text}</p>
              </AboutReveal>
            ))}
          </div>
        </Container>
      </section>

      <section
        className="bg-primary/10 py-16 sm:py-20"
        aria-labelledby="credentials-title"
      >
        <Container>
          <AboutReveal className="mx-auto max-w-3xl text-center">
            <SectionEyebrow align="center">
              Trust &amp; Credibility
            </SectionEyebrow>
            <h2
              id="credentials-title"
              className="mt-4 text-3xl leading-tight font-bold tracking-tight text-slate-950 sm:text-4xl"
            >
              Certifications &amp; Recognitions
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Our registrations, certifications, and industry affiliations
              reflect our commitment to professional business practices and
              quality standards. We display our applicable credentials and
              recognitions to provide our international business partners with
              greater confidence in working with us.
            </p>
          </AboutReveal>
          <ul className="mt-9 grid grid-cols-2 items-center gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 lg:gap-4">
            {credentials.map((credential, index) => (
              <li
                key={credential.src}
                className={`flex h-24 items-center justify-center border border-slate-200 bg-white p-4 sm:h-28 sm:p-5 ${index === credentials.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                <Image
                  src={credential.src}
                  alt={credential.alt}
                  width={320}
                  height={150}
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
                  className="max-h-full w-full object-contain"
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        className="relative isolate overflow-hidden bg-slate-950 py-16 text-white sm:py-20 lg:py-24"
        aria-labelledby="about-cta-title"
      >
        <Image
          src="/img/home/hero.webp"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-slate-950/80"
        />
        <Container className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
          <AboutReveal className="max-w-3xl">
            <SectionEyebrow className="text-blue-300">
              Partner with Bajrang Auto Parts
            </SectionEyebrow>
            <h2
              id="about-cta-title"
              className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl"
            >
              Your Bulk Automotive Sourcing Partner
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-300">
              Are you an automotive importer, wholesaler, distributor, dealer,
              or trading company looking for a reliable export partner?
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-300 sm:text-base">
              Connect with Bajrang Auto Parts Pvt. Ltd. to discuss your bulk
              requirements and explore opportunities for long-term international
              business collaboration.
            </p>
          </AboutReveal>
          <AboutReveal delay={0.12}>
            <a
              href="https://wa.link/3yq58y"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-primary inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-7"
            >
              Contact Us for B2B Export Enquiries{" "}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </AboutReveal>
        </Container>
      </section>
    </>
  );
}
