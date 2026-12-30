let arr = [12, 5, 18, 7, 24, 9, 30, 15, 42];
let even = arr.filter((element) => {
  return element % 2 === 0;
});
console.log(even);
let odd = arr.filter((element) => {
  return element % 2 !== 0;
});
console.log(odd);
let narr = arr.filter((element) => {
  return element > 15;
});
console.log(narr);
let marr = arr.filter((element) => {
  return element >= 10 && element <= 30;
});
console.log(marr);
