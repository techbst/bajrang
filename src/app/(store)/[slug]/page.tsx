import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { serverEnv } from "@/config/env";
import { PartsSearchHero } from "@/components/catalogue/parts-search-hero";

type CmsPage = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  content: string;
};

async function getCmsPage(slug: string): Promise<CmsPage | null> {
  const baseUrl =
    serverEnv.NEXT_PUBLIC_API_URL ||
    serverEnv.SERVER_API_URL ||
    "http://localhost:3000";
  const response = await fetch(
    `${baseUrl.replace(/\/$/, "")}/api/v1/cms-pages/${encodeURIComponent(slug)}`,
    { cache: "no-store" }
  );
  if (!response.ok) return null;
  const result = (await response.json()) as { data?: CmsPage };
  return result.data ?? null;
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const page = await getCmsPage((await params).slug);
  if (!page) return {};
  return { title: page.metaTitle, description: page.metaDescription };
}

export default async function CmsPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const page = await getCmsPage((await params).slug);
  if (!page) notFound();
  return (
    <main className="m-0 w-full p-0">
      <article className="m-0 w-full p-0">
        <h1 className="sr-only">{page.metaTitle}</h1>
        {/* { (await params).slug === "test" && <PartsSearchHero showSearch={true} /> } */}
        {/* <PartsSearchHero showSearch={true} /> */}
        <div className="cms-page-content m-0 w-full p-0" dangerouslySetInnerHTML={{ __html: page.content }} />
      </article>
    </main>
  );
}
