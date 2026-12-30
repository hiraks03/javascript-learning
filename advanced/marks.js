let marks = [45, 78, 32, 90, 65, 28, 85, 56, 72, 95];
let pass = marks.filter((element) => {
  return element > 40;
});
console.log(pass);
let nmarks = marks.map((element) => {
  return element + 5;
});
console.log(nmarks);
let total = marks.reduce((accumulator, element) => {
  return accumulator + element;
}, 0);
console.log(total);
let avg = total / marks.length;
console.log(avg);
let r1 = marks.find((element) => {
  return element > 80;
});
console.log(r1);
let r2 = marks.findIndex((element) => {
  return element < 35;
});
console.log(r2);
let r3 = marks.some((element) => {
  return element < 30;
});
console.log(r3);
let r4 = marks.every((element) => {
  return element < 100;
});
console.log(r4);
