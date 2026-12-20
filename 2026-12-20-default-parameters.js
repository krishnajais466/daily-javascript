// A default value is used when no value is given.
// Here, quantity becomes 1 if we do not pass it.
function totalPrice(price, quantity = 1) {
  return price * quantity;
}

console.log(totalPrice(50)); // 50, quantity is 1
console.log(totalPrice(50, 3)); // 150, quantity is 3
