// reduce() joins all items in an array into one value.
// Here it adds up all the prices to get one total.
const prices = [10, 25, 40, 15];
const total = prices.reduce((sum, price) => sum + price, 0);

console.log(total); // 90
