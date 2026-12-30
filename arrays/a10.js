let arr = [12, 7, 25, 40, 18, 55, 30];
let r1 = arr.find((element) => {
  return element > 20;
});
let r11 = arr.findIndex((element) => {
  return element > 20;
});
console.log(r1, ":", r11);
let r2 = arr.find((element) => {
  return element % 2 === 0;
});
let r22 = arr.findIndex((element) => {
  return element % 2 === 0;
});
console.log(r2, ":", r22);
let r3 = arr.find((element) => {
  return element > 50;
});
let r33 = arr.findIndex((element) => {
  return element > 50;
});
console.log(r3, ":", r33);
let r4 = arr.find((element) => {
  return element % 3 === 0 && element % 5 === 0;
});
let r44 = arr.findIndex((element) => {
  return element % 3 === 0 && element % 5 === 0;
});
console.log(r4, ":", r44);
