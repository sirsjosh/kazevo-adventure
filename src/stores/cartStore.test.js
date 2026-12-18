import { beforeEach, expect, mock, test } from "bun:test";
import { accessoryHandles } from "../lib/productContent";

let writes = 0;
let succeeds = true;
let snapshot = null;
let expired = false;
mock.module("@/lib/shopify", () => ({
  createShopifyCart: async () => { writes++; return succeeds ? { cartId: "cart", checkoutUrl: "https://shop.test/checkout", lineId: "line" } : null; },
  addLineToShopifyCart: async () => { writes++; return { success: succeeds, cartNotFound: expired, lineId: "extra" }; },
  updateShopifyCartLine: async () => { writes++; return { success: succeeds }; },
  removeLineFromShopifyCart: async () => { writes++; return { success: succeeds }; },
  getShopifyCart: async () => ({ data: { cart: snapshot } }),
  formatCheckoutUrl: (url) => url,
}));
mock.module("@/lib/meta-pixel", () => ({ trackAddToCart: () => {} }));
mock.module("@/lib/market", () => ({ readClientCountry: () => "US" }));
const { useCartStore } = await import("./cartStore");
const line = (handle, variantId = handle) => ({ product: { node: { handle, title: handle } }, variantId, variantTitle: "Blue", quantity: 1, price: { amount: "10", currencyCode: "USD" }, selectedOptions: [], lineId: "line" });
const bag = line("main-bag");
const accessory = line(accessoryHandles[0]);

beforeEach(() => {
  writes = 0; succeeds = true; snapshot = null; expired = false;
  useCartStore.setState({ items: [], cartId: null, checkoutUrl: null, countryCode: "US", isLoading: false, isSyncing: false });
});
test("empty cart rejects an accessory without a Shopify write", async () => {
  expect(await useCartStore.getState().addItem(accessory)).toBe(false);
  expect(writes).toBe(0);
  expect(useCartStore.getState().items).toHaveLength(0);
});
test("a main product followed by an accessory succeeds", async () => {
  expect(await useCartStore.getState().addItem(bag)).toBe(true);
  expect(await useCartStore.getState().addItem(accessory)).toBe(true);
  expect(useCartStore.getState().items).toHaveLength(2);
  expect(useCartStore.getState().getCheckoutUrl()).toBe("https://shop.test/checkout");
});
test("provider rejection reports failure rather than Added", async () => {
  succeeds = false;
  expect(await useCartStore.getState().addItem(bag)).toBe(false);
  expect(useCartStore.getState().items).toHaveLength(0);
});
test("expired cart reports failure and does not replay the add", async () => {
  useCartStore.setState({ items: [bag], cartId: "expired" });
  succeeds = false; expired = true;
  expect(await useCartStore.getState().addItem(accessory)).toBe(false);
  expect(useCartStore.getState().items).toEqual([]);
});
test("saved accessory-only cart cannot checkout or increase quantity", async () => {
  useCartStore.setState({ items: [accessory], cartId: "old", checkoutUrl: "https://shop.test/checkout" });
  expect(useCartStore.getState().getCheckoutUrl()).toBeNull();
  await useCartStore.getState().updateQuantity(accessory.variantId, 2);
  expect(writes).toBe(0);
  await useCartStore.getState().syncCart();
  expect(useCartStore.getState().items).toHaveLength(0);
  expect(useCartStore.getState().checkoutUrl).toBeNull();
});
test("removing the last main product removes add-ons too", async () => {
  useCartStore.setState({ items: [bag, accessory], cartId: "cart", checkoutUrl: "https://shop.test/checkout" });
  await useCartStore.getState().removeItem(bag.variantId);
  expect(writes).toBe(2);
  expect(useCartStore.getState().items).toHaveLength(0);
  expect(useCartStore.getState().getCheckoutUrl()).toBeNull();
});
test("sync cannot retain a stale main product missing from Shopify", async () => {
  useCartStore.setState({ items: [bag, accessory], cartId: "cart", checkoutUrl: "https://shop.test/checkout" });
  snapshot = { totalQuantity: 1, lines: { edges: [{ node: { id: "extra", quantity: 1, merchandise: { id: accessory.variantId, price: accessory.price } } }] } };
  await useCartStore.getState().syncCart();
  expect(useCartStore.getState().items).toHaveLength(0);
  expect(useCartStore.getState().getCheckoutUrl()).toBeNull();
});
test("checkout verification fails closed when Shopify cannot confirm the cart", async () => {
  useCartStore.setState({ items: [bag, accessory], cartId: "cart", checkoutUrl: "https://shop.test/checkout" });
  expect(await useCartStore.getState().syncCart()).toBe(false);
});
test("verified mixed carts remain available for checkout", async () => {
  useCartStore.setState({ items: [bag, accessory], cartId: "cart", checkoutUrl: "https://shop.test/checkout" });
  snapshot = { totalQuantity: 2, lines: { edges: [bag, accessory].map((i) => ({ node: { id: i.lineId, quantity: i.quantity, merchandise: { id: i.variantId, price: i.price } } })) } };
  expect(await useCartStore.getState().syncCart()).toBe(true);
  expect(useCartStore.getState().getCheckoutUrl()).toBe("https://shop.test/checkout");
});

test("a cart refresh blocks writes until it finishes, then adding succeeds", async () => {
  useCartStore.setState({ items: [bag], cartId: "cart", isSyncing: true });
  expect(await useCartStore.getState().addItem(accessory)).toBe(false);
  expect(writes).toBe(0);
  useCartStore.setState({ isSyncing: false });
  expect(await useCartStore.getState().addItem(accessory)).toBe(true);
  expect(writes).toBe(1);
  expect(useCartStore.getState().items).toHaveLength(2);
});
