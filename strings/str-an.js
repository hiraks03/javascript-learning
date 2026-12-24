let a = "programming";
let r = "";
for (let i = a.length - 1; i >= 0; i--) {
  r += a[i];
}
console.log(r);
let vow = 0;
let vowels = ["a", "e", "i", "o", "u"];
let narr = "";
for (let i = 0; i < a.length; i++) {
  for (let j = 0; j < vowels.length; j++) {
    if (a[i] === vowels[j]) {
      vow++;
      narr += a[i];
    }
  }
}
console.log(vow);
console.log(a.length - vow);
console.log(a[0]);
console.log(a[a.length - 1]);
console.log(narr);
console.log(narr.length);
