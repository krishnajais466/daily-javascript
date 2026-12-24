// map() makes a new array by changing every item in the old one.
// The old array stays the same.
const prices = [10, 20, 30];
const doublePrices = prices.map((price) => price * 2);

console.log(doublePrices); // [20, 40, 60]
console.log(prices); // [10, 20, 30]
