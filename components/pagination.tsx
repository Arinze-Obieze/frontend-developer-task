import Link from "next/link";

import { buildProductsQueryString } from "@/lib/utils/search-params";

type PaginationProps = {
  page: number;
  pageCount: number;
  query: string;
  category: string;
};

function PaginationLink({
  href,
  label,
  disabled,
  active = false,
}: {
  href: string;
  label: string;
  disabled?: boolean;
  active?: boolean;
}) {
  const classes = active
    ? "border-slate-950 bg-slate-950 !text-white hover:bg-slate-950 hover:!text-white visited:!text-white focus-visible:!text-white"
    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50";

  if (disabled) {
    return (
      <span className="inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-slate-200 bg-slate-100 px-4 text-sm font-medium text-slate-400">
        {label}
      </span>
    );
  }

  return (
    <Link
      href={`${href}#products-view`}
      aria-current={active ? "page" : undefined}
      className={`inline-flex h-11 min-w-11 items-center justify-center rounded-full border px-4 text-sm font-medium transition-colors ${classes}`}
    >
      <span className={active ? "!text-white" : undefined}>{label}</span>
    </Link>
  );
}

export function Pagination({
  page,
  pageCount,
  query,
  category,
}: PaginationProps) {
  if (pageCount <= 1) {
    return null;
  }

  const visiblePages = Array.from(
    { length: Math.min(pageCount, 5) },
    (_, index) => {
      const start = Math.max(1, Math.min(page - 2, pageCount - 4));

      return start + index;
    },
  ).filter((pageNumber) => pageNumber <= pageCount);

  return (
    <nav
      aria-label="Pagination"
      className="panel flex flex-wrap items-center justify-center gap-3 rounded-[1.5rem] p-4"
    >
      <PaginationLink
        href={`/?${buildProductsQueryString({
          page: page - 1,
          query,
          category,
        })}`}
        label="Previous"
        disabled={page <= 1}
      />
      {visiblePages.map((pageNumber) => (
        <PaginationLink
          key={pageNumber}
          href={`/?${buildProductsQueryString({
            page: pageNumber,
            query,
            category,
          })}`}
          label={String(pageNumber)}
          active={page === pageNumber}
        />
      ))}
      <PaginationLink
        href={`/?${buildProductsQueryString({
          page: page + 1,
          query,
          category,
        })}`}
        label="Next"
        disabled={page >= pageCount}
      />
    </nav>
  );
}
