let a = "javascript";
let vowels = ["a", "e", "i", "o", "u"];
let count = 0;
for (let i = 0; i < a.length; i++)
  for (let j = 0; j < vowels.length; j++) {
    if (a[i] === vowels[j]) {
      count++;
    }
  }
console.log(count);
