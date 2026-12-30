// every checks all items in a list.
// It gives true only if every item passes the test.

const marks = [55, 62, 78, 90];

const allPassed = marks.every((mark) => mark >= 40);

console.log("All passed:", allPassed); // true

const prices = [120, 80, 200];

const allAbove100 = prices.every((price) => price > 100);

console.log("All above 100:", allAbove100); // false, because 80 is not
