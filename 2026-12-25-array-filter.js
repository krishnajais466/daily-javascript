// filter() makes a new array with only the items that pass a test.
// The old array stays the same.
const prices = [10, 25, 40, 15];
const bigPrices = prices.filter((price) => price > 20);

console.log(bigPrices); // [25, 40]
console.log(prices); // [10, 25, 40, 15]
