let arr = [15, 3, 8, 22, 7, 22, 10, 5, 18];
let l = arr[0];
let s = arr[0];
let sl = -Infinity;
let ss = Infinity;
let sum = 0;
let even = 0;
let odd = 0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] > l) {
    sl = l;
    l = arr[i];
  }
  if (arr[i] > sl && arr[i] < l) {
    sl = arr[i];
  }
  if (arr[i] < s) {
    ss = s;
    s = arr[i];
  }
  if (arr[i] < ss && arr[i] > s) {
    ss = arr[i];
  }
  if (arr[i] % 2 === 0) {
    even++;
  }
  if (arr[i] % 2 !== 0) {
    odd++;
  }
  sum += arr[i];
}
if (sl === -Infinity) {
  sl = "Does not exist";
}
if (ss === Infinity) {
  ss = "Does not exist";
}
let avg = sum / arr.length;
let narr = [];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] > avg) {
    narr.push(arr[i]);
  }
}
console.log(l);
console.log(s);
console.log(sl);
console.log(ss);
console.log(sum);
console.log(avg);
console.log(narr);
console.log(even);
console.log(odd);
