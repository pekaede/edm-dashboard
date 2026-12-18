import assert from "node:assert/strict";
import { it } from "node:test";
import { sourceGraph } from "./mounted-source.mjs";

const { getSafeOriginalUrl } = sourceGraph().load("components/ExtendedEmailFilter.tsx");

it("returns trimmed safe http(s) original URLs", () => {
  assert.equal(getSafeOriginalUrl("https://example.test/a"), "https://example.test/a");
  assert.equal(getSafeOriginalUrl("http://example.test/a"), "http://example.test/a");
  assert.equal(getSafeOriginalUrl("HTTPS://EXAMPLE.TEST/A"), "HTTPS://EXAMPLE.TEST/A");
  assert.equal(getSafeOriginalUrl("  https://example.test/a  "), "https://example.test/a");
  assert.equal(getSafeOriginalUrl("\u00a0https://example.test/a\u00a0"), "https://example.test/a");
});

it("rejects unsafe or invalid original URLs", () => {
  for (const url of [
    "javascript:alert(1)",
    "JaVaScRiPt:alert(1)",
    "data:text/html,x",
    "//evil.test",
    "/relative",
    "https:example.test",
    "   ",
    "",
    undefined,
    "https://",
  ]) {
    assert.equal(getSafeOriginalUrl(url), null, String(url));
  }
});
