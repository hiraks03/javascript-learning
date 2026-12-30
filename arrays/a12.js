let arr = [12, 18, 25, 30, 42, 55];
let even = arr.some((element) => {
  return element % 2 === 0;
});
console.log(even);
let r1 = arr.every((element) => {
  return element > 10;
});
console.log(r1);
let r2 = arr.some((element) => {
  return element > 100;
});
console.log(r2);
let r3 = arr.every((element) => {
  return element % 3 === 0;
});
console.log(r3);
let odd = arr.some((element) => {
  return element % 2 !== 0;
});
console.log(odd);
let r4 = arr.every((element) => {
  return element < 60;
});
console.log(r4);
