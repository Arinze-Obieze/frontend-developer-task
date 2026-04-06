import { ITEMS_PER_PAGE } from "@/lib/constants";
import type {
  ProductsFilterParams,
  ProductsPageSearchParams,
} from "@/types/product";

function getSingleValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export function parseProductsSearchParams(
  searchParams: ProductsPageSearchParams,
): ProductsFilterParams {
  const page = Number.parseInt(getSingleValue(searchParams.page), 10);

  return {
    page: Number.isNaN(page) || page < 1 ? 1 : page,
    query: getSingleValue(searchParams.q).trim(),
    category: getSingleValue(searchParams.category).trim(),
    pageSize: ITEMS_PER_PAGE,
  };
}

export function buildProductsQueryString({
  page,
  query,
  category,
}: {
  page: number;
  query: string;
  category: string;
}) {
  const params = new URLSearchParams();

  if (page > 1) {
    params.set("page", String(page));
  }

  if (query) {
    params.set("q", query);
  }

  if (category) {
    params.set("category", category);
  }

  return params.toString();
}
