import { describe, expect, test } from "bun:test";
import { canAddCartItem, hasPrimaryProduct } from "./cartRules";
import { accessoryHandles } from "./productContent";

const item = (handle, quantity = 1) => ({ product: { node: { handle } }, quantity });
const bag = item("primary-bag");

describe("upsell-only cart rules", () => {
  test("every add-on is blocked from an empty cart", () => {
    for (const handle of accessoryHandles) expect(canAddCartItem([], handle)).toBe(false);
  });
  test("another accessory does not unlock an add-on", () => {
    for (const handle of accessoryHandles) expect(canAddCartItem([item(accessoryHandles[0])], handle)).toBe(false);
  });
  test("a main product unlocks all add-ons", () => {
    for (const handle of accessoryHandles) expect(canAddCartItem([bag], handle)).toBe(true);
  });
  test("zero-quantity main products do not unlock add-ons or checkout", () => {
    expect(hasPrimaryProduct([item("primary-bag", 0)])).toBe(false);
    expect(canAddCartItem([item("primary-bag", 0)], accessoryHandles[0])).toBe(false);
  });
  test("main products can still start a new cart", () => {
    expect(canAddCartItem([], bag.product.node.handle)).toBe(true);
  });
  test("checkout requires a main product", () => {
    expect(hasPrimaryProduct([])).toBe(false);
    expect(hasPrimaryProduct(accessoryHandles.map((handle) => item(handle)))).toBe(false);
    expect(hasPrimaryProduct([bag, item(accessoryHandles[0])])).toBe(true);
  });
});