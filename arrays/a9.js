let arr = [10, 25, 30, 45, 50, 65];
let result = arr.find((element) => {
  return element > 30;
});
console.log(result);

let res = arr.findIndex((element) => {
  return element > 30;
});
console.log(res);
