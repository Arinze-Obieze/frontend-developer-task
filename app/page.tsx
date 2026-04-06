import dynamic from "next/dynamic";
import { Suspense } from "react";

import { EmptyState } from "@/components/empty-state";
import { Pagination } from "@/components/pagination";
import { ProductCard } from "@/components/product-card";
import { ProductGridSkeleton } from "@/components/product-grid-skeleton";
import { SectionHeading } from "@/components/section-heading";
import { getCategories, getProducts } from "@/lib/api/products";
import {
  ITEMS_PER_PAGE,
  LISTING_COPY,
  LISTING_TITLE,
  SITE_NAME,
} from "@/lib/constants";
import { formatCategoryLabel } from "@/lib/utils/format";
import { parseProductsSearchParams } from "@/lib/utils/search-params";
import type { ProductsPageSearchParams } from "@/types/product";

const SearchControls = dynamic(
  () =>
    import("@/components/search-controls").then((mod) => mod.SearchControls),
  {
    loading: () => <ProductGridSkeleton count={3} className="min-h-36" />,
  },
);

type PageProps = {
  searchParams: Promise<ProductsPageSearchParams>;
};

export default async function Home({ searchParams }: PageProps) {
  const params = parseProductsSearchParams(await searchParams);
  const [productsResult, categories] = await Promise.all([
    getProducts(params),
    getCategories(),
  ]);

  const activeCategoryLabel = params.category
    ? formatCategoryLabel(params.category)
    : "All categories";

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
      <section className="grid gap-6 rounded-[2rem] border border-white/60 bg-[linear-gradient(135deg,rgba(11,61,145,0.95),rgba(3,7,18,0.94)),radial-gradient(circle_at_top_left,rgba(125,211,252,0.3),transparent_35%)] p-6 text-white shadow-[0_32px_80px_-42px_rgba(3,7,18,0.75)] sm:p-8 lg:grid-cols-[1.3fr_0.9fr] lg:items-end">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-200/90">
            {SITE_NAME}
          </p>
          <div className="space-y-3">
            <h1 className="max-w-2xl text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-5xl">
              {LISTING_TITLE}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
              {LISTING_COPY}
            </p>
          </div>
        </div>
        <dl className="grid gap-4 rounded-[1.5rem] border border-white/15 bg-white/10 p-5 backdrop-blur md:grid-cols-3 lg:grid-cols-1">
          <div>
            <dt className="text-sm text-slate-300">Visible results</dt>
            <dd className="mt-1 text-3xl font-semibold">
              {productsResult.products.length}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-300">Total matches</dt>
            <dd className="mt-1 text-3xl font-semibold">
              {productsResult.total}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-300">Active filter</dt>
            <dd className="mt-1 text-lg font-medium">{activeCategoryLabel}</dd>
          </div>
        </dl>
      </section>

      <Suspense fallback={<ProductGridSkeleton count={3} className="min-h-36" />}>
        <SearchControls
          categories={categories}
          initialCategory={params.category}
          initialQuery={params.query}
        />
      </Suspense>

      <section id="products-view" className="space-y-6 scroll-mt-6 sm:scroll-mt-8">
        <SectionHeading
          title="Browse products"
          eyebrow="Server-rendered catalog"
          description={`Showing page ${params.page} with ${ITEMS_PER_PAGE} items per page. Search state is reflected in the URL for easy sharing.`}
        />

        {productsResult.products.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {productsResult.products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={index < 4 && params.page === 1}
                />
              ))}
            </div>
            <Pagination
              page={params.page}
              pageCount={Math.max(1, Math.ceil(productsResult.total / ITEMS_PER_PAGE))}
              query={params.query}
              category={params.category}
            />
          </>
        ) : (
          <EmptyState
            title="No products match your filters"
            description="Try a broader keyword, switch back to all categories, or clear the current search to explore the full catalog again."
          />
        )}
      </section>
    </main>
  );
}
