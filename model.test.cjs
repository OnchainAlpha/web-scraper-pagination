const test = require("node:test");
const assert = require("node:assert/strict");
const { collectPages } = require("./model.js");
test("a repeat increases raw count without adding another product", () => {
  const r = collectPages(2);
  assert.equal(r.catalog.length, 5);
  assert.equal(r.repeated, 1);
  assert.equal(r.current[0].previous, 8);
  assert.equal(r.next, 3);
});
test("a new price replaces the record only when requested", () => {
  const first = collectPages(2),
    last = collectPages(2, true);
  assert.equal(first.catalog[2].price, 8);
  assert.equal(last.catalog[2].price, 7);
  assert.equal(last.catalog[2].source, 2);
  assert.equal(collectPages(1, true).catalog[2].price, 8);
});
test("the final page has no successor", () => {
  const r = collectPages(4);
  assert.equal(r.catalog.length, 8);
  assert.equal(r.repeated, 4);
  assert.equal(r.next, null);
  for (const n of [0, 5, 1.5]) assert.throws(() => collectPages(n));
});
