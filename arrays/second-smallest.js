const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.question("Enter the numbers :", (input) => {
  if (input.trim().length === 0) {
    console.log("NO INPUT");
  } else {
    let arr = input.trim().split(/\s+/).map(Number);
    let s = Infinity;
    let ss = Infinity;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] < s) {
        ss = s;
        s = arr[i];
      } else if (arr[i] < ss && arr[i] > s) {
        ss = arr[i];
      }
    }
    if (ss === Infinity) {
      console.log("Second smallest does not exist");
    } else {
      console.log("Second smallest =", ss);
    }
  }
  rl.close();
});
