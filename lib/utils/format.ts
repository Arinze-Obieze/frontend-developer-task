const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatCurrency(value: number) {
  return currencyFormatter.format(value);
}

export function formatCategoryLabel(value: string | null | undefined) {
  if (typeof value !== "string" || value.length === 0) {
    return "All categories";
  }

  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function formatRating(value: number) {
  return `${value.toFixed(1)} / 5`;
}
