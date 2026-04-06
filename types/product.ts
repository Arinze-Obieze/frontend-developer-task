export type Review = {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
};

export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand?: string;
  sku: string;
  weight: number;
  warrantyInformation?: string;
  shippingInformation?: string;
  availabilityStatus?: string;
  reviews?: Review[];
  returnPolicy?: string;
  minimumOrderQuantity?: number;
  thumbnail?: string;
  images?: string[];
};

export type ProductListResponse = {
  products: Product[];
  total: number;
};

export type ProductsResponse = {
  products: Product[];
  total: number;
  page: number;
  pageSize: number;
};

export type ProductsPageSearchParams = {
  page?: string | string[];
  q?: string | string[];
  category?: string | string[];
};

export type ProductsFilterParams = {
  page: number;
  pageSize: number;
  query: string;
  category: string;
};
