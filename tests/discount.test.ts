import { describe, it, expect } from 'vitest';
import { calcDiscountRate, type Tier } from '../src/discount';

type Case = { tier: Tier; subtotal: number; promo: number; expected: number };

describe('calcDiscountRate', () => {
  describe('базові ставки', () => {
    it.each<Case>([
      { tier: 'basic', subtotal: 100, promo: 0, expected: 0 },
      { tier: 'silver', subtotal: 100, promo: 0, expected: 0.05 },
      { tier: 'gold', subtotal: 100, promo: 0, expected: 0.1 },
    ])('$tier без знижки за суму й промокоду: $expected', (c) => {
      expect(calcDiscountRate(c.tier, c.subtotal, c.promo)).toBeCloseTo(
        c.expected,
        10,
      );
    });
  });

  describe('межа суми замовлення 2000', () => {
    it.each<Case>([
      { tier: 'basic', subtotal: 1999, promo: 0, expected: 0 },
      { tier: 'basic', subtotal: 2000, promo: 0, expected: 0.05 },
      { tier: 'basic', subtotal: 2001, promo: 0, expected: 0.05 },
      { tier: 'silver', subtotal: 2001, promo: 0, expected: 0.1 },
      { tier: 'gold', subtotal: 2001, promo: 0, expected: 0.15 },
    ])('$tier, сума $subtotal: $expected', (c) => {
      expect(calcDiscountRate(c.tier, c.subtotal, c.promo)).toBeCloseTo(
        c.expected,
        10,
      );
    });
  });

  describe('промокод додається', () => {
    it.each<Case>([
      { tier: 'silver', subtotal: 100, promo: 0.05, expected: 0.1 },
      { tier: 'gold', subtotal: 2001, promo: 0.05, expected: 0.2 },
    ])('$tier, сума $subtotal, промокод $promo: $expected', (c) => {
      expect(calcDiscountRate(c.tier, c.subtotal, c.promo)).toBeCloseTo(
        c.expected,
        10,
      );
    });
  });

  describe('верхня межа 0.25', () => {
    it.each<Case>([
      { tier: 'silver', subtotal: 100, promo: 0.19, expected: 0.24 },
      { tier: 'silver', subtotal: 100, promo: 0.2, expected: 0.25 },
      { tier: 'silver', subtotal: 100, promo: 0.21, expected: 0.25 },
      { tier: 'gold', subtotal: 2001, promo: 0.15, expected: 0.25 },
    ])('$tier, сума $subtotal, промокод $promo: $expected', (c) => {
      expect(calcDiscountRate(c.tier, c.subtotal, c.promo)).toBeCloseTo(
        c.expected,
        10,
      );
    });
  });

  describe('промокод за замовчуванням', () => {
    it('без третього аргументу промокод дорівнює нулю', () => {
      expect(calcDiscountRate('silver', 100)).toBeCloseTo(0.05, 10);
      expect(calcDiscountRate('gold', 2000)).toBeCloseTo(0.15, 10);
    });
  });

  describe('від’ємний промокод', () => {
    it('нульовий промокод не є помилкою', () => {
      expect(() => calcDiscountRate('basic', 100, 0)).not.toThrow();
    });

    it.each([
      { tier: 'basic' as const, subtotal: 100, promo: -0.01 },
      { tier: 'gold' as const, subtotal: 5000, promo: -1 },
    ])('$tier, промокод $promo відхиляється', (c) => {
      expect(() => calcDiscountRate(c.tier, c.subtotal, c.promo)).toThrow(
        'INVALID_PROMO',
      );
    });
  });
});
