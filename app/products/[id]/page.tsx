import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ResilientImage } from "@/components/resilient-image";
import { getProductById } from "@/lib/api/products";
import { SITE_NAME } from "@/lib/constants";
import {
  formatCategoryLabel,
  formatCurrency,
  formatRating,
} from "@/lib/utils/format";

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const id = Number.parseInt((await params).id, 10);

  if (Number.isNaN(id)) {
    return {
      title: "Product not found",
    };
  }

  try {
    const product = await getProductById(id);

    return {
      title: product.title,
      description: product.description,
      openGraph: {
        title: product.title,
        description: product.description,
        images: product.thumbnail ? [product.thumbnail] : [],
      },
    };
  } catch {
    return {
      title: "Product not found",
      description: `The requested product could not be loaded from ${SITE_NAME}.`,
    };
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const id = Number.parseInt((await params).id, 10);

  if (Number.isNaN(id)) {
    notFound();
  }

  let product;

  try {
    product = await getProductById(id);
  } catch {
    notFound();
  }

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
      <header className="panel flex flex-col gap-4 rounded-[2rem] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="space-y-3">
          <Link
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
            href="/"
          >
            <span aria-hidden="true">←</span>
            <span>Back to catalog</span>
          </Link>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm text-slate-600"
          >
            <Link className="transition hover:text-slate-950" href="/">
              Catalog
            </Link>
            <span>/</span>
            <span>{formatCategoryLabel(product.category)}</span>
            <span>/</span>
            <span className="text-slate-950">{product.title}</span>
          </nav>
        </div>

        <div className="rounded-[1.5rem] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
          Browse details, then jump back to the full catalog anytime.
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="panel relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/60 bg-[radial-gradient(circle_at_top,rgba(219,234,254,0.8),rgba(255,255,255,0.5))]">
          <ResilientImage
            src={product.images?.[0] || product.thumbnail}
            alt={product.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
        </div>

        <article className="panel flex flex-col gap-6 rounded-[2rem] p-6 sm:p-8">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-800">
              {formatCategoryLabel(product.category)}
            </p>
            <h1 className="text-4xl font-semibold tracking-[-0.05em] text-slate-950">
              {product.title}
            </h1>
            <p className="text-base leading-7 text-slate-600">
              {product.description}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-slate-50 p-4">
              <dt className="text-sm text-slate-500">Price</dt>
              <dd className="mt-1 text-xl font-semibold text-slate-950">
                {formatCurrency(product.price)}
              </dd>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <dt className="text-sm text-slate-500">Rating</dt>
              <dd className="mt-1 text-xl font-semibold text-slate-950">
                {formatRating(product.rating)}
              </dd>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <dt className="text-sm text-slate-500">Brand</dt>
              <dd className="mt-1 text-xl font-semibold text-slate-950">
                {product.brand || "Independent"}
              </dd>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <dt className="text-sm text-slate-500">Stock</dt>
              <dd className="mt-1 text-xl font-semibold text-slate-950">
                {product.stock}
              </dd>
            </div>
          </dl>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Shipping
              </h2>
              <p className="mt-2 text-base text-slate-700">
                {product.shippingInformation || "Shipping information unavailable"}
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Warranty
              </h2>
              <p className="mt-2 text-base text-slate-700">
                {product.warrantyInformation || "Warranty details unavailable"}
              </p>
            </div>
          </div>

          {product.reviews && product.reviews.length > 0 ? (
            <section className="space-y-3">
              <h2 className="text-xl font-semibold tracking-[-0.03em] text-slate-950">
                Recent reviews
              </h2>
              <div className="grid gap-3">
                {product.reviews.slice(0, 3).map((review) => (
                  <article
                    key={`${review.reviewerEmail}-${review.date}`}
                    className="rounded-[1.5rem] border border-slate-200 bg-white p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-semibold text-slate-950">
                        {review.reviewerName}
                      </h3>
                      <p className="text-sm text-slate-500">
                        {formatRating(review.rating)}
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {review.comment}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </article>
      </section>
    </main>
  );
}
