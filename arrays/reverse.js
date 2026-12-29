const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.question("Enter n :", (n) => {
  rl.question("Enter the numbers :", (input) => {
    if (n.trim().length === 0 || input.trim().length === 0) {
      console.log("NO INPUT");
    } else {
      let arr = input.trim().split(/\s+/).map(Number);
      let rev = [];
      let size = Number(n);
      if (size === arr.length) {
        for (let i = arr.length - 1; i >= 0; i--) {
          rev.push(arr[i]);
        }
        console.log("Reversed =", rev);
      } else {
        console.log("INVALID ARRAY INPUT");
      }
    }
    rl.close();
  });
});
