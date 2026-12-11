import { beforeEach, describe, expect, mock, test } from "bun:test";

let permission = true;
let permissionLookup = async () => permission;
mock.module("./consent", () => ({
  canTrack: () => permissionLookup(),
  readChoice: () => permission ? "granted" : "denied",
}));
const { trackViewContent, setPixelConsent, setPixelReady } = await import("./meta-pixel");
const calls = [];
const product = {
  content_ids: ["gid://shopify/ProductVariant/123"],
  content_name: "kazevo Outdoor Backpack",
  content_type: "product",
  currency: "USD",
  value: 50,
};
const views = () => calls.filter((call) => call[0] === "track" && call[1] === "ViewContent");
const settle = async () => { await Promise.resolve(); await Promise.resolve(); };

beforeEach(() => {
  globalThis.window = {
    location: { hostname: "kazevo.store", pathname: "/kazevo-outdoor" },
    fbq: (...args) => calls.push(args),
  };
  permission = true;
  permissionLookup = async () => permission;
  setPixelConsent(false);
  calls.length = 0;
});

describe("product views during pixel startup", () => {
  test("an already-permitted view waits for init then sends exactly once", async () => {
    await trackViewContent(product);
    expect(views()).toHaveLength(0);
    setPixelConsent(true);
    expect(views()).toHaveLength(0);
    setPixelReady();
    await settle();
    setPixelReady();
    await settle();
    expect(views()).toHaveLength(1);
    expect(views()[0]?.[2]).toMatchObject({ content_ids: ["123"], value: 50, currency: "USD" });
  });

  test("a delayed allowed regional lookup preserves the landing view", async () => {
    let resolve;
    permissionLookup = () => new Promise((done) => { resolve = done; });
    const pending = trackViewContent(product);
    expect(views()).toHaveLength(0);
    resolve(true);
    await pending;
    permissionLookup = async () => true;
    setPixelConsent(true);
    setPixelReady();
    await settle();
    expect(views()).toHaveLength(1);
  });

  test("a refused view is never replayed on later acceptance", async () => {
    permission = false;
    await trackViewContent(product);
    permission = true;
    setPixelConsent(true);
    setPixelReady();
    await settle();
    expect(views()).toHaveLength(0);
  });

  test("withdrawal discards a permitted pending view", async () => {
    await trackViewContent(product);
    permission = false;
    setPixelConsent(false);
    permission = true;
    setPixelConsent(true);
    setPixelReady();
    await settle();
    expect(views()).toHaveLength(0);
  });

  test("latest refusal blocks a send even before the tracker syncs", async () => {
    await trackViewContent(product);
    setPixelConsent(true);
    permission = false;
    setPixelReady();
    await settle();
    expect(views()).toHaveLength(0);
  });

  test("navigation discards a view pending for the previous page", async () => {
    await trackViewContent(product);
    window.location.pathname = "/shipping";
    setPixelConsent(true);
    setPixelReady();
    await settle();
    expect(views()).toHaveLength(0);
  });

  test("preview hosts never send views", async () => {
    window.location.hostname = "localhost";
    setPixelConsent(true);
    setPixelReady();
    await trackViewContent(product);
    expect(views()).toHaveLength(0);
  });

  test("new views send normally once ready", async () => {
    setPixelConsent(true);
    setPixelReady();
    await trackViewContent(product);
    expect(views()).toHaveLength(1);
  });
});