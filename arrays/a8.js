let arr = [10, 20, 30, 40, 50];
let sum = arr.reduce((accumulator, element) => {
  return accumulator + element;
}, 0);
console.log(sum);
let product = arr.reduce((accumulator, element) => {
  return accumulator * element;
}, 1);
console.log(product);
let max = arr.reduce((accumulator, element) => {
  if (element > accumulator) {
    return element;
  } else {
    return accumulator;
  }
}, arr[0]);
console.log(max);
let even = arr.reduce((accumulator, element) => {
  if (element % 2 === 0) {
    return accumulator + 1;
  } else {
    return accumulator;
  }
}, 0);
console.log(even);
