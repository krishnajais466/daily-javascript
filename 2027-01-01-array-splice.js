// splice removes or adds items in a list.
// Unlike slice, it changes the first list.

const fruits = ["apple", "banana", "mango", "orange"];

// Start at index 1, remove 1 item, add "grapes".
fruits.splice(1, 1, "grapes");

console.log(fruits); // ["apple", "grapes", "mango", "orange"]
