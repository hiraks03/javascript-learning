const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.question("Enter n: ", (n) => {
  rl.question("Enter array: ", (input) => {
    if (input.trim().length === 0) {
      console.log("NO INPUT");
    } else {
      let arr = input.trim().split(/\s+/).map(Number);
      let sum = 0;
      for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
      }
      console.log("Sum =", sum);
    }
    rl.close();
  });
});
