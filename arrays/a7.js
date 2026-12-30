let arr = [10, 20, 30, 40];
let sum = arr.reduce((accumulator, element) => {
  return accumulator + element;
}, 0);
console.log(sum);
