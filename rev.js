//revision file
let arr = [4, 8, 12, 16, 20, 24]; // create narr w/nos > avg
let narr = [];
let sum = 0;
for (let i = 0; i < arr.length; i++) {
  sum += arr[i];
}
let avg = sum / arr.length;
for (let j = 0; j < arr.length; j++) {
  if (arr[j] > avg) {
    narr.push(arr[j]);
  }
}
console.log(narr);
