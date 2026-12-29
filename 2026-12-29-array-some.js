// some checks if at least one item passes a test
// It gives true or false
const prices = [40, 80, 120, 60];

const hasCostlyItem = prices.some((price) => price > 100);

console.log(hasCostlyItem); // true, because 120 is more than 100
