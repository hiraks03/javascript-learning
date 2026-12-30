let arr = [2, 4, 6, 8, 10];
let multiply = arr.map((element) => {
  return element * 3;
});
let add = arr.map((element) => {
  return element + 5;
});
let squared = arr.map((element) => {
  return element * element;
});
console.log(multiply);
console.log(add);
console.log(squared);
