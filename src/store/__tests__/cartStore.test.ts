import { describe, expect, it } from "vitest";
import {
  getCartTotals,
  mergeCartItem,
  removeCartItem,
  setCartItemQty,
} from "../cartStore";

describe("cartStore reducer helpers", () => {
  it("merges quantities by color and caps at 9", () => {
    let items = mergeCartItem([], 0, 2);
    expect(items).toEqual([{ colorIndex: 0, qty: 2 }]);

    items = mergeCartItem(items, 0, 3);
    expect(items).toEqual([{ colorIndex: 0, qty: 5 }]);

    items = mergeCartItem(items, 0, 8);
    expect(items).toEqual([{ colorIndex: 0, qty: 9 }]);
  });

  it("keeps different colors as separate line items", () => {
    let items = mergeCartItem([], 0, 1);
    items = mergeCartItem(items, 2, 2);
    expect(items).toEqual([
      { colorIndex: 0, qty: 1 },
      { colorIndex: 2, qty: 2 },
    ]);
    expect(getCartTotals(items, 99)).toEqual({ totalQty: 3, subtotal: 297 });
  });

  it("updates quantity, clamps to 9, and removes when < 1", () => {
    let items = [{ colorIndex: 1, qty: 2 }];
    items = setCartItemQty(items, 1, 12);
    expect(items).toEqual([{ colorIndex: 1, qty: 9 }]);

    items = setCartItemQty(items, 1, 0);
    expect(items).toEqual([]);
  });

  it("removes a line item by colorIndex", () => {
    const items = [
      { colorIndex: 0, qty: 1 },
      { colorIndex: 1, qty: 2 },
    ];
    expect(removeCartItem(items, 0)).toEqual([{ colorIndex: 1, qty: 2 }]);
  });
});
