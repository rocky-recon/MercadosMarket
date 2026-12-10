// Prices are stored as whole cents (integers), never floating-point dollars,
// so totals can't pick up rounding errors like 0.1 + 0.2 = 0.30000000000000004.

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** 349 -> "$3.49". Anything that isn't a safe, non-negative integer is rejected. */
export function formatCents(cents) {
  if (!Number.isSafeInteger(cents) || cents < 0) throw new RangeError(`invalid price: ${cents}`);
  return usd.format(cents / 100);
}
