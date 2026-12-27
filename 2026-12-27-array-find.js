// find() gives the first item that matches a test.
// Here it finds the first price above 50.
const prices = [20, 45, 80, 60];
const firstBigPrice = prices.find((price) => price > 50);

console.log(firstBigPrice); // 80
