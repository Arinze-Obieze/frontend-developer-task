import { cache } from "react";

import { DUMMY_JSON_BASE_URL, ITEMS_PER_PAGE } from "@/lib/constants";
import type {
  Product,
  ProductListResponse,
  ProductsFilterParams,
  ProductsResponse,
} from "@/types/product";

type DummyJsonProductsPayload = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

type DummyJsonCategory =
  | string
  | {
      slug?: string;
      name?: string;
      url?: string;
    };

async function fetchJson<T>(
  path: string,
  init?: RequestInit & {
    next?: {
      revalidate?: number;
    };
  },
): Promise<T> {
  const response = await fetch(`${DUMMY_JSON_BASE_URL}${path}`, init);

  if (!response.ok) {
    throw new Error(`Failed to fetch ${path}: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const getCategories = cache(async (): Promise<string[]> => {
  const categories = await fetchJson<DummyJsonCategory[]>("/products/categories", {
    next: { revalidate: 60 * 60 * 24 },
  });

  return categories
    .map((category) => {
      if (typeof category === "string") {
        return category;
      }

      return category.slug ?? category.name ?? "";
    })
    .filter(Boolean);
});

export async function getProducts(
  params: ProductsFilterParams,
): Promise<ProductsResponse> {
  const hasQuery = params.query.length > 0;
  const hasCategory = params.category.length > 0;

  if (!hasQuery && !hasCategory) {
    return getPaginatedProducts(params.page);
  }

  const allProducts = await getAllProducts();
  const normalizedQuery = params.query.toLowerCase();

  const filteredProducts = allProducts.products.filter((product) => {
    const matchesCategory = hasCategory
      ? product.category === params.category
      : true;

    const searchableContent = [
      product.title,
      product.description,
      product.brand,
      product.category,
      ...(product.tags ?? []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesQuery = hasQuery
      ? searchableContent.includes(normalizedQuery)
      : true;

    return matchesCategory && matchesQuery;
  });

  const startIndex = (params.page - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  return {
    products: paginatedProducts,
    total: filteredProducts.length,
    page: params.page,
    pageSize: ITEMS_PER_PAGE,
  };
}

export const getProductById = cache(async (id: number): Promise<Product> => {
  return fetchJson<Product>(`/products/${id}`, {
    next: { revalidate: 60 * 30 },
  });
});

const getAllProducts = cache(async (): Promise<ProductListResponse> => {
  const payload = await fetchJson<DummyJsonProductsPayload>("/products?limit=0", {
    next: { revalidate: 60 * 10 },
  });

  return {
    products: payload.products,
    total: payload.total,
  };
});

async function getPaginatedProducts(page: number): Promise<ProductsResponse> {
  const skip = (page - 1) * ITEMS_PER_PAGE;
  const payload = await fetchJson<DummyJsonProductsPayload>(
    `/products?limit=${ITEMS_PER_PAGE}&skip=${skip}`,
    {
      next: { revalidate: 60 * 10 },
    },
  );

  return {
    products: payload.products,
    total: payload.total,
    page,
    pageSize: ITEMS_PER_PAGE,
  };
}
