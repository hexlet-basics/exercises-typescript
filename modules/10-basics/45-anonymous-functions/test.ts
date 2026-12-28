import { expect, test } from "vitest";

import getPrices from "./index";

test("keeps only prices and converts them to numbers", () => {
  expect(getPrices(["1200", "", "out of stock", "350"])).toEqual([1200, 350]);
});

test("returns only numbers greater than zero", () => {
  expect(getPrices(["99.9", "15", "0", "-5", "1"])).toEqual([99.9, 15, 1]);
});

test("returns an empty array when there are no prices", () => {
  expect(getPrices(["", "out of stock"])).toEqual([]);
  expect(getPrices([])).toEqual([]);
});
