let freq = {};
let ch = "a";
if (freq[ch]) {
  freq[ch]++;
} else {
  freq[ch] = 1;
}
console.log(freq);
