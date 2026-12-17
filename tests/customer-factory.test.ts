import { describe, it, expect } from 'vitest';
import { faker } from '@faker-js/faker';
import { makeCustomer, makeText } from '../e2e/data/factories';

describe('makeCustomer', () => {
  it('повертає однакові дані за однакового початкового значення генератора', () => {
    faker.seed(42);
    const first = makeCustomer();
    faker.seed(42);
    const second = makeCustomer();

    expect(second).toEqual(first);
  });

  it('повертає різні дані за різних початкових значень', () => {
    faker.seed(1);
    const first = makeCustomer();
    faker.seed(2);
    const second = makeCustomer();

    expect(second).not.toEqual(first);
  });

  it('перевизначає лише задані поля', () => {
    faker.seed(7);

    const customer = makeCustomer({ lastName: '' });

    expect(customer.lastName).toBe('');
    expect(customer.firstName).not.toBe('');
    expect(customer.postalCode).toMatch(/^\d{5}$/);
  });
});

describe('makeText', () => {
  it('повертає задану кількість слів', () => {
    faker.seed(3);

    expect(makeText(4).split(' ')).toHaveLength(4);
  });
});
