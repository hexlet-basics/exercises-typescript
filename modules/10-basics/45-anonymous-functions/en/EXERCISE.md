A store calculates the average price from a price list kept in a spreadsheet, and the contents of every cell arrive as strings. Some products have no price, so the cell is empty or says "out of stock". When converted to a number, an empty string becomes zero and lowers the average, while text becomes `NaN` and breaks the whole calculation. That is why the store first picks only the real prices from the list.

Complete the `getPrices()` function. It takes an array of strings `cells` with the contents of the cells and returns an array of prices as numbers. A price is a number greater than zero. The `Number()` function converts a string to a number.

```typescript
getPrices(["1200", "", "out of stock", "350"]); // [1200, 350]
getPrices(["", "out of stock"]); // []
```

Solve the task with anonymous functions. You do not need to specify their parameter types because TypeScript infers them.
