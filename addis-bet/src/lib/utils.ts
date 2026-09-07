export function formatPrice(amount: number, currency: string = "ETB") {
  return `${currency} ${amount.toLocaleString("en-US")}`;
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}
