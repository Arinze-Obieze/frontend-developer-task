"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

import { buildProductsQueryString } from "@/lib/utils/search-params";
import { formatCategoryLabel } from "@/lib/utils/format";

type SearchControlsProps = {
  categories: string[];
  initialQuery: string;
  initialCategory: string;
};

const DEBOUNCE_MS = 400;

export function SearchControls({
  categories,
  initialQuery,
  initialCategory,
}: SearchControlsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    const handle = window.setTimeout(() => {
      const currentQuery = searchParams.get("q") ?? "";
      const currentCategory = searchParams.get("category") ?? "";

      if (currentQuery === query && currentCategory === category) {
        return;
      }

      const nextQueryString = buildProductsQueryString({
        page: 1,
        query,
        category,
      });

      startTransition(() => {
        router.replace(`/?${nextQueryString}#products-view`, { scroll: false });
      });
    }, DEBOUNCE_MS);

    return () => {
      window.clearTimeout(handle);
    };
  }, [category, query, router, searchParams]);

  return (
    <section className="panel rounded-[1.75rem] p-5 sm:p-6">
      <div className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr_auto] lg:items-end">
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Search products</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, brand, or keyword"
            className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-950 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-950 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {formatCategoryLabel(item)}
              </option>
            ))}
          </select>
        </label>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          {isPending ? "Updating results..." : "Results stay shareable via URL"}
        </div>
      </div>
    </section>
  );
}
