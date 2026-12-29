const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.question("Enter n: ", (n) => {
  rl.question("Enter array: ", (input) => {
    if (n.trim().length === 0 || input.trim().length === 0) {
      console.log("NO INPUT");
    } else {
      let arr = input.trim().split(/\s+/).map(Number);
      let result = [];
      for (let i = 0; i < arr.length; i++) {
        result.push(arr[i]);
      }
      console.log(result);
    }
    rl.close();
  });
});
