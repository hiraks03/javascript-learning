const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.question("Enter string: ", (str) => {
  let freq = {};
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (ch === " ") {
      continue;
    } else {
      if (freq[ch]) {
        freq[ch]++;
      } else {
        freq[ch] = 1;
      }
    }
  }
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (freq[ch] === 1) {
      console.log(ch);
      break;
    } else {
      console.log("No Non Repeating Character");
      break;
    }
  }
  rl.close();
});
