import { Container } from "@/components/common/container";
import { useHomepageContent } from "./homepage-content";

const certificates = Array.from({ length: 8 }, (_, index) => ({
  src: `/img/home/cert-${index + 1}.webp`,
  name: `Certification ${index + 1}`
}));

export function Certifications() {
  const editable = useHomepageContent("certifications", null) as any;
  const heading = editable?.heading ?? "Certified & Trusted Worldwide";
  const images =
    Array.isArray(editable?.images) && editable.images.length
      ? editable.images
      : certificates.map((certificate) => certificate.src);
  const dynamicCertificates = images.map((src: string, index: number) => ({
    src,
    name: `${heading} ${index + 1}`
  }));
  return (
    <section className="bg-white py-20" aria-labelledby="certifications-title">
      <Container>
        {/* <h2 id="certifications-title" className="mb-3 text-sm font-semibold text-slate-900">
          Certified &amp; Trusted Worldwide
        </h2> */}
      </Container>
      <div className="country-marquee overflow-x-auto motion-safe:overflow-hidden">
        <div className="container-narrow container">
            <div className="text-center">
              <div className="mb-3 flex justify-center">
                <p className="inline-flex items-center gap-3 text-xs font-bold text-primary uppercase">
                  <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#0760bc]"></span>ACHIEVEMENTS
                  <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#0760bc]"></span></p>
              </div>
                <h2 id="certifications-title" className="text-3xl font-bold text-foreground uppercase sm:text-4xl">{heading}</h2>
                <p className="mx-auto mt-4 mb-10 max-w-3xl text-base text-muted-foreground sm:text-lg ">{editable?.subheading ?? "Recognized for our commitment to quality, excellence, and trusted business practices."}</p>
              </div>
        </div>
        <div className="country-marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className={`flex min-w-[100vw] gap-3 pr-3 ${copy === 1 ? "motion-reduce:hidden" : ""}`}
            >
              {dynamicCertificates.map(
                (certificate: { src: string; name: string }) => (
                  <li
                    key={certificate.src}
                    className="flex h-20 w-36 flex-[1_0_auto] items-center justify-center rounded-lg border border-slate-200 bg-white p-2.5 sm:h-24 sm:w-44 xl:w-56"
                  >
                    <img
                      src={certificate.src}
                      alt={copy === 0 ? certificate.name : ""}
                      width={600}
                      height={350}
                      className="size-full object-contain"
                    />
                  </li>
                )
              )}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
