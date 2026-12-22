import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculatePrice } from './price.js';

test('가격과 수량을 곱한다', () => {
  assert.equal(calculatePrice({ price: 1000, count: 3 }), 3000);
});
