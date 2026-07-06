import assert from "node:assert/strict";
import test from "node:test";

import { normalizeRouteParam } from "@/lib/utils";

test("normalizeRouteParam converts arrays to their first value", () => {
  assert.equal(
    normalizeRouteParam(["essay-feedback", "other"]),
    "essay-feedback",
  );
});

test("normalizeRouteParam returns empty string for missing values", () => {
  assert.equal(normalizeRouteParam(undefined), "");
});

test("normalizeRouteParam preserves plain string values", () => {
  assert.equal(normalizeRouteParam("essay-feedback"), "essay-feedback");
});
