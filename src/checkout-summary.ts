export interface CheckoutSummary {
  itemTotal: number;
  tax: number;
  total: number;
}

const TAX_PERCENT = 8;

export function calcCheckoutSummary(pricesInCents: number[]): CheckoutSummary {
  for (const price of pricesInCents) {
    if (!Number.isInteger(price) || price < 0) {
      throw new Error('INVALID_PRICE');
    }
  }
  const itemTotal = pricesInCents.reduce((sum, price) => sum + price, 0);
  const tax = Math.round((itemTotal * TAX_PERCENT) / 100);
  return { itemTotal, tax, total: itemTotal + tax };
}
