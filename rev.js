//revision file
const fs = require("fs");
let input = fs.readFileSync(0, "utf8").trim().split(/\s+/);
let str1 = input[0];
let str2 = input[1];
let freq = {};
for (let i = 0; i < str1.length; i++) {
  let ch = str1[i];
  if (freq[ch]) {
    freq[ch]++;
  } else {
    freq[ch] = 1;
  }
}
let nfreq = {};
for (let i = 0; i < str2.length; i++) {
  let ch = str2[i];
  if (nfreq[ch]) {
    nfreq[ch]++;
  } else {
    nfreq[ch] = 1;
  }
}
let isAnagram = true;
if (str1.length !== str2.length) {
  isAnagram = false;
} else {
  for (let key in freq) {
    if (freq[key] !== nfreq[key]) {
      isAnagram = false;
      break;
    }
  }
}
if (isAnagram) {
  console.log("isAnagram");
} else {
  console.log("NOT ANAGRAM");
}
