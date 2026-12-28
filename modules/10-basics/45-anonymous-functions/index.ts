function getPrices(cells: string[]): number[] {
  // BEGIN
  return cells.map((cell) => Number(cell)).filter((price) => price > 0);
  // END
}

export default getPrices;
