import { getPrice } from './price.js';

export function getTotal(items) {
  return items.reduce((sum, item) => sum + getPrice(item), 0);
}
