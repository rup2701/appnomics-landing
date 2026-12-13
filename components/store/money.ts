/** $4.00 for whole dollars and cents alike, so prices line up in a grid. */
export function money(amount: number, currency = "AUD"): string {
  return new Intl.NumberFormat("en-AU", { style: "currency", currency, currencyDisplay: "narrowSymbol" }).format(amount);
}

export function lowestPrice(variants: { price: number }[]): number {
  return Math.min(...variants.map((v) => v.price));
}
