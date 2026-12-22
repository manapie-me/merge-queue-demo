export function calculatePrice(item) {
  const total = item.price * item.count;
  return item.count >= 3 ? total * 0.9 : total;
}
