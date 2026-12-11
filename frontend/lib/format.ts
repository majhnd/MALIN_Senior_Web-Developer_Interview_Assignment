export function formatPrice(price: number | string, symbol = '$') {
  const n = Number(price);
  return `${symbol}${Number.isInteger(n) ? n : n.toFixed(2)}`;
}
