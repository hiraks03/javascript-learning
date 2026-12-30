const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.question("Enter string: ", (str) => {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] >= "a" && str[i] <= "z") count++;
    if (str[i] >= "A" && str[i] <= "Z") count++;
  }
  console.log(count);
  rl.close();
});
