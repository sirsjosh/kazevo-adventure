import { expect, test } from "bun:test";
import { orderCatalog } from "./catalogOrder";

const p = (handle) => ({ node: { handle } });

test("Outdoor first, Mini second, new products next, the rest in Shopify order", () => {
  const shopify = ["mini", "old-a", "outdoor", "old-b", "new-1", "new-2"].map(p);
  const ordered = orderCatalog(shopify, ["outdoor", "mini"], ["new-2", "new-1"]);
  expect(ordered.map((x) => x.node.handle)).toEqual(["outdoor", "mini", "new-2", "new-1", "old-a", "old-b"]);
});
