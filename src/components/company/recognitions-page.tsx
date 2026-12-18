import Image from "next/image";
import {
  Award,
  ArrowRight,
  BadgeCheck,
  Building2,
  Globe2,
  Handshake,
  HeartHandshake,
  Landmark,
  Newspaper,
  Scale,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionEyebrow } from "@/components/common/section-eyebrow";
import { AboutReveal } from "./about-motion";
import { PartsSearchHero } from "../catalogue/parts-search-hero";

const achievements = [
  {
    title: "Authorised Economic Operator (AEO)",
    category: "Government Recognition",
    description:
      "Authorised Economic Operator (AEO) is a programme under the aegis of the World Customs Organization (WCO) SAFE Framework of Standards to secure and facilitate global trade. We are proud to announce that we are an AEO T-1 accredited entity by Indian Customs, giving us major benefits in customs clearance of our factory-stuffed containers and more.",
    logo: "/img/home/cert-4.webp",
    logoAlt: "AEO, Indian Customs",
    icon: Globe2
  },
  {
    title: "Star Export House",
    category: "Government Recognition",
    description:
      "Star Export House status is awarded to exporters who excel in international trade and successfully achieve the prescribed minimum export performance over a qualifying period. Receiving Star Export House accreditation from the Government of India in 2018 was a significant milestone in our journey.",
    icon: Award
  },
  {
    title: "ISO 9001:2015 Certified",
    category: "Quality Certification",
    description:
      "In a global marketplace, checks and balances are essential. Quality certification helps buyers identify suppliers committed to quality management standards. We are an ISO 9001:2015 certified company by International Accreditation Service (IAS).",
    icon: ShieldCheck
  },
  {
    title: "FIEO Associate Member",
    category: "Industry Membership",
    description:
      "The Federation of Indian Export Organisations (FIEO) is the apex trade promotion organisation set up by the Ministry of Commerce, Government of India. We are proud to be an Associate Member of FIEO.",
    logo: "/img/home/cert-5.webp",
    logoAlt: "Federation of Indian Export Organisations",
    icon: Building2
  },
  {
    title: "MSME Registered Member",
    category: "Government Registration",
    description:
      "The Ministry of Micro, Small and Medium Enterprises (MSME) is a Government of India body supporting the growth and development of micro, small, and medium enterprises. We are registered as a member of MSME.",
    logo: "/img/home/cert-6.webp",
    logoAlt: "Ministry of Micro, Small and Medium Enterprises",
    icon: Landmark
  },
  {
    title: "Indian Industries Association (IIA)",
    category: "Industry Membership",
    description:
      "Indian Industries Association (IIA) is a representative body of MSMEs and a reputed chamber of commerce that supports businesses, including exporters, with various industry-related services. We are proud members of the Indian Industries Association.",
    logo: "/img/home/cert-7.webp",
    logoAlt: "Indian Industries Association",
    icon: Handshake
  },
  {
    title: "Registered Intellectual Property",
    category: "Intellectual Property",
    description:
      "Our company has registered the Intellectual Property (IP) of its logo to establish a distinctive brand identity and protect our name from unauthorised use and misuse.",
    logo: "/img/home/cert-2.webp",
    logoAlt: "Intellectual Property India",
    icon: Scale
  },
  {
    title: "Featured by INFOMEDIA 18",
    category: "Media Recognition",
    description:
      "INFOMEDIA 18 is a large media and publishing house in India with a magazine named Aftermarket. We are delighted that they selected our company to feature our journey of success and recognise our reputation for ethical business practices.",
    logo: "/img/home/cert-8.webp",
    logoAlt: "Infomedia 18",
    icon: Newspaper
  }
];

const principles = [
  { title: "Ethical Business Practices", icon: Scale },
  { title: "Customer-First Approach", icon: HeartHandshake },
  { title: "Quality-Focused Operations", icon: BadgeCheck },
  { title: "Long-Term Business Partnerships", icon: Handshake }
];

export function RecognitionsPage() {
  return (
    <main className="bg-white">
      <PartsSearchHero showSearch={true} />
      <section
        className="relative isolate overflow-hidden bg-[#fff] border-b border-slate-200"
        aria-labelledby="recognitions-hero-title"
      >
        {/* <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(7,96,188,0.38),transparent_55%)]" /> */}
        <Container className="grid gap-10 py-14 sm:py-18 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:py-24">
          <AboutReveal>
            <SectionEyebrow className="text-primary">
              Our Recognitions
            </SectionEyebrow>
            <h1
              
              className="mt-4 max-w-3xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl"
            >
              Recognised for Our Commitment. Trusted for Our Excellence.
            </h1>
            <p className="mt-4 text-base leading-7 font-semibold text-slate-600 sm:text-lg">
              Achievements That Reflect Our Journey in Global Automotive
              Exports.
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              We&apos;re proud to have received prestigious recognitions from
              various departments and organisations of the Government of India
              and the wider export industry. These achievements have supported
              our growth and helped establish our name in the Indian automotive
              spare parts export sector.
            </p>
            <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-black">
              <Sparkles className="size-4 text-primary" /> Milestones built
              through trust, professional practice, and partnership.
            </p>
          </AboutReveal>

          <AboutReveal
            delay={0.12}
            className="relative mx-auto w-full max-w-xl"
          >
            <div
              className="absolute -top-5 right-4 size-32 rounded-full border border-blue-300/20 sm:right-8 sm:size-44"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
              <div className="flex min-h-32 items-center justify-center bg-white p-5 sm:min-h-40 sm:p-7">
                <Image
                  src="/img/home/cert-4.webp"
                  alt="AEO, Indian Customs"
                  width={280}
                  height={150}
                  className="max-h-16 w-full object-contain sm:max-h-20"
                />
              </div>
              <div className="mt-8 flex min-h-32 items-center justify-center bg-white p-5 sm:mt-10 sm:min-h-40 sm:p-7">
                <Image
                  src="/img/home/cert-5.webp"
                  alt="Federation of Indian Export Organisations"
                  width={280}
                  height={150}
                  className="max-h-16 w-full object-contain sm:max-h-20"
                />
              </div>
              <div className="-mt-8 flex min-h-32 items-center justify-center bg-white p-5 sm:-mt-10 sm:min-h-40 sm:p-7">
                <Image
                  src="/img/home/cert-6.webp"
                  alt="Ministry of Micro, Small and Medium Enterprises"
                  width={280}
                  height={150}
                  className="max-h-16 w-full object-contain sm:max-h-20"
                />
              </div>
              <div className="flex min-h-32 items-center justify-center bg-white p-5 sm:min-h-40 sm:p-7">
                <Image
                  src="/img/home/cert-7.webp"
                  alt="Indian Industries Association"
                  width={280}
                  height={150}
                  className="max-h-16 w-full object-contain sm:max-h-20"
                />
              </div>
            </div>
            <p className="mt-4 text-right text-xs font-semibold tracking-[0.14em] text-blue-200 uppercase">
              Credentials &amp; industry affiliations
            </p>
          </AboutReveal>
        </Container>
      </section>

      <section
        className="py-16 sm:py-20 lg:py-24"
        aria-labelledby="recognition-story-title"
      >
        <Container className="grid items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <AboutReveal className="relative min-h-[280px] overflow-hidden bg-slate-100 sm:min-h-[380px]">
            <Image
              src="/img/home/form_sbu.webp"
              alt="Bajrang Auto Parts team supporting automotive customers"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
            <p className="absolute right-5 bottom-5 left-5 text-sm font-semibold text-white sm:right-7 sm:bottom-7 sm:left-7 sm:text-base">
              Trust is built in the way we work with our partners.
            </p>
          </AboutReveal>
          <AboutReveal delay={0.1}>
            <SectionEyebrow>Our Recognition Story</SectionEyebrow>
            <h2
              id="recognition-story-title"
              className="mt-4 text-3xl leading-tight font-bold tracking-tight text-slate-950 sm:text-4xl"
            >
              More Than Certificates. A Journey of Achievement.
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
              <p>
                These are not just certificates; they represent milestones
                earned at different stages of our journey through hard work and
                fair business practices.
              </p>
              <p>
                We believe our clients are our business partners, and this
                philosophy has been an important part of our consistent growth
                and success.
              </p>
              <p>
                These recognitions are a direct result of our commitment to
                meeting client expectations and creating customer experiences
                that become a source of competitive advantage.
              </p>
              <p>
                Our achievements encourage us to continue improving, delivering
                dependable service, and building stronger relationships with our
                business partners.
              </p>
            </div>
          </AboutReveal>
        </Container>
      </section>

      <section
        className="bg-primary/10 py-16 sm:py-20 lg:py-24"
        aria-labelledby="achievements-title"
      >
        <Container>
          <AboutReveal className="mx-auto max-w-3xl text-center">
            <SectionEyebrow align="center">Our Achievements</SectionEyebrow>
            <h2
              id="achievements-title"
              className="mt-4 text-3xl leading-tight font-bold tracking-tight text-slate-950 sm:text-4xl"
            >
              Recognitions That Define Our Journey
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Our recognitions, certifications, and industry affiliations
              reflect our commitment to professional business practices, quality
              standards, and international trade.
            </p>
          </AboutReveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-12">
            {achievements.map((item, index) => {
              const Icon = item.icon;
              const span =
                index === 0
                  ? "sm:col-span-2 lg:col-span-6"
                  : index === 7
                    ? "sm:col-span-2 lg:col-span-6"
                    : "lg:col-span-3";
              return (
                <AboutReveal
                  key={item.title}
                  delay={(index % 4) * 0.055}
                  className={span}
                >
                  <article className="group hover:border-primary/40 flex h-full flex-col border border-slate-200 bg-white p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(7,36,70,0.10)] sm:p-6">
                    <div className="flex min-h-24 items-center justify-between gap-4 border-b border-slate-100 pb-4 sm:min-h-28">
                      <span className="text-primary group-hover:bg-primary grid size-11 shrink-0 place-items-center bg-blue-50 transition-colors group-hover:text-white">
                        <Icon className="size-5" strokeWidth={1.8} />
                      </span>
                      {item.logo ? (
                        <div className="flex h-16 min-w-0 flex-1 items-center justify-end sm:h-20">
                          <Image
                            src={item.logo}
                            alt={item.logoAlt || ""}
                            width={260}
                            height={140}
                            sizes="(min-width: 1024px) 18vw, 40vw"
                            className="max-h-full max-w-[72%] object-contain"
                          />
                        </div>
                      ) : (
                        <span className="text-right text-xs font-bold tracking-[0.15em] text-slate-400 uppercase">
                          Recognition
                          <br />
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      )}
                    </div>
                    <p className="text-primary mt-4 text-[11px] font-bold tracking-[0.15em] uppercase">
                      {item.category}
                    </p>
                    <h3 className="mt-2 text-lg leading-snug font-bold text-slate-950 sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  </article>
                </AboutReveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section
        className="bg-slate-950 py-16 text-white sm:py-20 lg:py-24"
        aria-labelledby="partnership-title"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            <AboutReveal>
              <SectionEyebrow className="text-blue-300">
                Built on Trust
              </SectionEyebrow>
              <h2
                id="partnership-title"
                className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-4xl"
              >
                Recognition Is Earned Through Strong Partnerships.
              </h2>
              <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
                We believe that sustainable business growth comes from trust,
                transparency, consistent service, and a commitment to customer
                expectations.
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
                Every recognition represents another step in our journey towards
                becoming a dependable global sourcing partner for the automotive
                industry.
              </p>
            </AboutReveal>
            <ul className="grid gap-x-7 sm:grid-cols-2">
              {principles.map(({ title, icon: Icon }) => (
                <li
                  key={title}
                  className="flex items-center gap-4 border-t border-white/20 py-5 sm:py-6"
                >
                  <Icon
                    className="size-6 shrink-0 text-blue-300"
                    strokeWidth={1.7}
                  />
                  <span className="text-sm font-semibold text-white sm:text-base">
                    {title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section
        className="bg-primary relative isolate overflow-hidden py-16 text-white sm:py-20 lg:py-24"
        aria-labelledby="recognitions-cta-title"
      >
        <Image
          src="/img/home/main__banner.webp"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-slate-950/70"
        />
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <AboutReveal className="max-w-3xl">
            <SectionEyebrow className="text-blue-200">
              Grow with a Recognised Export Partner
            </SectionEyebrow>
            <h2
              id="recognitions-cta-title"
              className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-4xl"
            >
              Looking for a Reliable Automotive Export Partner?
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-200 sm:text-base">
              Partner with Bajrang Auto Parts Pvt. Ltd. for bulk automotive
              spare parts sourcing and explore opportunities for long-term
              international business collaboration.
            </p>
          </AboutReveal>
          <AboutReveal delay={0.12}>
            <a
              href="https://wa.link/3yq58y"
              target="_blank"
              rel="noopener noreferrer"
              className="group text-primary inline-flex min-h-12 items-center justify-center gap-3 bg-white px-6 py-3 text-center text-sm font-bold transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-7"
            >
              Contact Us for B2B Export Enquiries{" "}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </AboutReveal>
        </Container>
      </section>
    </main>
  );
}
