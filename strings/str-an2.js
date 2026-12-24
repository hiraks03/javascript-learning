let a = "javascript";
let vow = ["a", "e", "i", "o", "u"];
let w = "";
let vowels = 0;
for (let i = a.length - 1; i >= 0; i--) {
  w += a[i];
}
console.log(w);
for (let i = 0; i < a.length; i++)
  for (let j = 0; j < vow.length; j++) {
    if (a[i] === vow[j]) {
      vowels++;
    }
  }
console.log(vowels);
console.log(a.length - vowels);
let nw = "";
for (let i = 0; i < a.length; i++) {
  if (i % 2 === 0) {
    nw += a[i].toUpperCase();
  } else {
    nw += a[i];
  }
}
console.log(nw);
