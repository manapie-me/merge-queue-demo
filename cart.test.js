import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getTotal } from './cart.js';

test('장바구니 합계를 구한다', () => {
  const items = [
    { price: 1000, count: 3 },
    { price: 500, count: 2 },
  ];
  assert.equal(getTotal(items), 4000);
});
