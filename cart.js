import { calculatePrice } from './price.js';

export function getTotal(items) {
  return items.reduce((sum, item) => sum + calculatePrice(item), 0);
}
