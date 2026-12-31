// slice copies a part of a list.
// The first list does not change.

const fruits = ["apple", "banana", "mango", "orange", "grapes"];

// Start at index 1, stop before index 3.
const someFruits = fruits.slice(1, 3);

console.log(someFruits); // ["banana", "mango"]
console.log(fruits); // all 5 fruits are still here
