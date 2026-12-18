/**
 * Shop grid order: the pinned products first (in the order given), then the
 * newest products (in the order given), then everything else as Shopify
 * returned it.
 */
export function orderCatalog<T extends { node: { handle: string } }>(
  products: readonly T[],
  pinnedHandles: readonly string[],
  newHandles: readonly string[],
): T[] {
  const priority = [...pinnedHandles, ...newHandles];
  const rank = (handle: string) => {
    const index = priority.indexOf(handle);
    return index === -1 ? priority.length : index;
  };
  return products
    .map((product, index) => ({ product, index }))
    .sort((a, b) => rank(a.product.node.handle) - rank(b.product.node.handle) || a.index - b.index)
    .map(({ product }) => product);
}
