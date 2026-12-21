import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHomepageContent } from "./homepage-content";

export function ContactCta() {
  const editable = useHomepageContent("contactCta", null) as any;
  return (
    <section
      className="pt-20 pb-0 relative overflow-hidden"
      aria-labelledby="contact-cta-title"
    >
      
      <div className="container !px-0">
        <div className="grid items-center justify-items-center gap-6 rounded-2xl bg-[linear-gradient(180deg,#0066A8_0%,#004877_100%)] p-5 text-center text-white shadow-[0_18px_45px_rgba(4,62,103,0.2)] sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:justify-items-start lg:gap-12 lg:text-left relative overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover absolute top-0 left-0 opacity-[0.2] "
          >
            <source src="/img/video/bg-1.mp4" type="video/mp4" />
          </video>
          <div className="relative z-1">
            <h2
              id="contact-cta-title"
              className="text-xl font-semibold text-balance uppercase sm:text-2xl"
            >
              {editable?.heading ?? "Need Help Finding the Right Product?"}
            </h2>
            <p className="mt-1 text-base text-white/90 sm:text-md">
              {editable?.text ?? "Our Parts Experts Can Help. Call for immediate assistance."}
            </p>
          </div>

          <Button
            asChild
            variant="light"
            className="max-w-full gap-3 px-4 sm:gap-4 sm:px-4  z-1"
          >
            <Link href={editable?.buttonHref ?? "/contact"}>
              {editable?.buttonText ?? "Send Requirement"}
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 sm:size-4"
              />
            </Link>
          </Button>

          <a
            href="tel:+919718346347"
            className="text-center lg:min-w-56 lg:text-right  z-1"
          >
            <span className="block text-2xl font-semibold uppercase">
              {editable?.phone ?? "+91 971-8346-347"}
            </span>
            <span className="mt-2 block text-[12px] text-white/90 sm:text-sm">
              {editable?.phoneLine ?? "Call us between 10 AM – 7 PM GMT (+05:30)"}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
