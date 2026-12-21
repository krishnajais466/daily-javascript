// Rest parameters collect many values into one array.
// The three dots before the name do this job.
function totalPrice(...prices) {
  let total = 0;
  for (const price of prices) {
    total = total + price;
  }
  return total;
}

// A shop bill with three items.
console.log(totalPrice(40, 60, 25)); // 125
console.log(totalPrice(10, 20)); // 30
