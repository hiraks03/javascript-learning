let arr = [10, 20, 30, 40, 50];
let r1 = arr.some((element) => {
  return element > 20;
});
console.log(r1);
let r2 = arr.every((element) => {
  return element > 5;
});
console.log(r2);
let r3 = arr.some((element) => {
  return element > 50;
});
console.log(r3);
let r4 = arr.every((element) => {
  return element > 10;
});
console.log(r4);
