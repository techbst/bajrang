import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import searchProducts from "@/data/catalogue/static-search-products.json";
import { PartsSearchHero } from "@/components/catalogue/parts-search-hero";

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const product = searchProducts.find((item) => item.id === id);
  return { title: product ? `${product.partNumber} | ${product.name}` : "Part details" };
}

export default async function StaticSearchProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = searchProducts.find((item) => item.id === id);
  if (!product) notFound();

  return (
    <main className="min-h-[70vh] bg-slate-50">
      {/* <PartsSearchHero /> */}
      <div className="container grid gap-8 py-16 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-white p-8">
          <Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain p-8" priority />
        </div>
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">{product.brand} · {product.model}</p>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{product.partNumber}</h1>
          <p className="mt-3 text-lg font-semibold text-slate-800">{product.name}</p>
          <span className="mt-4 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary">{product.productType}</span>
          <p className="mt-6 leading-7 text-slate-600">{product.description}</p>
          <dl className="mt-7 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
            <div><dt className="text-xs text-slate-500">Vehicle</dt><dd className="mt-1 font-semibold text-slate-900">{product.brand} {product.model}</dd></div>
            <div><dt className="text-xs text-slate-500">Year</dt><dd className="mt-1 font-semibold text-slate-900">{product.year}</dd></div>
            <div><dt className="text-xs text-slate-500">Category</dt><dd className="mt-1 font-semibold text-slate-900">{product.category}</dd></div>
            <div><dt className="text-xs text-slate-500">Availability</dt><dd className="mt-1 font-semibold text-slate-900">Confirm by enquiry</dd></div>
          </dl>
          <Link href={`/contact?part=${encodeURIComponent(product.partNumber)}#enquiry-form`} className="mt-8 inline-flex h-11 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white transition hover:bg-blue-800">Request a quote</Link>
        </section>
      </div>
    </main>
  );
}
