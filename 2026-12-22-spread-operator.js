// The spread operator copies items from one array into a new array.
// The three dots before the array name do this job.
const fruits = ["apple", "banana"];
const moreFruits = [...fruits, "mango"];

// The first array stays the same, the new one has one extra item.
console.log(fruits); // ["apple", "banana"]
console.log(moreFruits); // ["apple", "banana", "mango"]
