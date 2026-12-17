import { describe, it, expect } from 'vitest';
import { calcCheckoutSummary } from '../src/checkout-summary';

describe('calcCheckoutSummary', () => {
  describe('підсумок замовлення', () => {
    it.each([
      { prices: [], expected: { itemTotal: 0, tax: 0, total: 0 } },
      { prices: [0], expected: { itemTotal: 0, tax: 0, total: 0 } },
      { prices: [100], expected: { itemTotal: 100, tax: 8, total: 108 } },
      {
        prices: [100, 200, 300],
        expected: { itemTotal: 600, tax: 48, total: 648 },
      },
      {
        prices: [2999, 999],
        expected: { itemTotal: 3998, tax: 320, total: 4318 },
      },
    ])('ціни $prices', ({ prices, expected }) => {
      expect(calcCheckoutSummary(prices)).toEqual(expected);
    });
  });

  describe('округлення податку до цента', () => {
    it.each([
      { itemTotal: 6, tax: 0 },
      { itemTotal: 7, tax: 1 },
      { itemTotal: 31, tax: 2 },
      { itemTotal: 32, tax: 3 },
    ])('сума $itemTotal центів: податок $tax', ({ itemTotal, tax }) => {
      expect(calcCheckoutSummary([itemTotal])).toEqual({
        itemTotal,
        tax,
        total: itemTotal + tax,
      });
    });
  });

  describe('некоректні ціни', () => {
    it.each([
      { name: 'від’ємна', prices: [-1] },
      { name: 'від’ємна серед коректних', prices: [100, -1, 200] },
      { name: 'дробова', prices: [1.5] },
      { name: 'NaN', prices: [NaN] },
      { name: 'нескінченність', prices: [Infinity] },
    ])('$name ціна відхиляється', ({ prices }) => {
      expect(() => calcCheckoutSummary(prices)).toThrow('INVALID_PRICE');
    });
  });
});
