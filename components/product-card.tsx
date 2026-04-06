import Link from "next/link";

import {
  formatCategoryLabel,
  formatCurrency,
  formatRating,
} from "@/lib/utils/format";
import type { Product } from "@/types/product";

import { ResilientImage } from "./resilient-image";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

export function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <article className="panel group flex h-full flex-col overflow-hidden rounded-[1.75rem] transition-transform duration-200 hover:-translate-y-1">
      <Link className="flex h-full flex-col" href={`/products/${product.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden border-b border-slate-200/80 bg-[radial-gradient(circle_at_top,rgba(219,234,254,0.85),rgba(255,255,255,0.55))]">
          <ResilientImage
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
            priority={priority}
          />
          <div className="absolute left-4 top-4 rounded-full border border-white/50 bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700 shadow-sm">
            {formatCategoryLabel(product.category)}
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-4 p-5">
          <div className="space-y-2">
            <h2 className="line-clamp-2 text-xl font-semibold tracking-[-0.03em] text-slate-950">
              {product.title}
            </h2>
            <p className="line-clamp-3 text-sm leading-6 text-slate-600">
              {product.description}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-slate-50 p-3">
              <dt className="text-slate-500">Price</dt>
              <dd className="mt-1 text-base font-semibold text-slate-950">
                {formatCurrency(product.price)}
              </dd>
            </div>
            <div className="rounded-2xl bg-slate-50 p-3">
              <dt className="text-slate-500">Rating</dt>
              <dd className="mt-1 text-base font-semibold text-slate-950">
                {formatRating(product.rating)}
              </dd>
            </div>
            <div className="rounded-2xl bg-slate-50 p-3">
              <dt className="text-slate-500">Brand</dt>
              <dd className="mt-1 truncate text-base font-semibold text-slate-950">
                {product.brand || "Independent"}
              </dd>
            </div>
            <div className="rounded-2xl bg-slate-50 p-3">
              <dt className="text-slate-500">Stock</dt>
              <dd className="mt-1 text-base font-semibold text-slate-950">
                {product.stock}
              </dd>
            </div>
          </dl>
        </div>
      </Link>
    </article>
  );
}
