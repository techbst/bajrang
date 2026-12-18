import type { Metadata } from "next";
import { RecognitionsPage } from "@/components/company/recognitions-page";

export const metadata: Metadata = {
  title: { absolute: "Recognitions & Achievements | Bajrang Auto Parts" },
  description:
    "Explore Bajrang Auto Parts' recognitions, AEO accreditation, Star Export House status, ISO 9001:2015 certification, industry memberships, and achievements in automotive exports.",
  alternates: {
    canonical: "/recognitions"
  }
};

export default function RecognitionsRoute() {
  return <RecognitionsPage />;
}
