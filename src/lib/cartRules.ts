import { isAccessoryHandle } from "./productContent";

interface CartProduct {
  product: { node: { handle: string } };
  quantity: number;
}

/** Upsells require a primary product already in the cart. */
export function hasPrimaryProduct(items: readonly CartProduct[]): boolean {
  return items.some((item) => item.quantity > 0 && !isAccessoryHandle(item.product.node.handle));
}

export function canAddCartItem(items: readonly CartProduct[], handle: string): boolean {
  return !isAccessoryHandle(handle) || hasPrimaryProduct(items);
}