let arr = [4, 10, 3, 15, 20, 7, 9];
let a = [];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] > 8) {
    a.push(arr[i]);
  }
}
console.log(a.length);
