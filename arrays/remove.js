const readline = require("readline"); //removes recurring numbers
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.question("Enter the numbers :", (input) => {
  if (input.trim().length === 0) {
    console.log("NO INPUT");
  } else {
    let arr = input.trim().split(/\s+/).map(Number);
    let narr = [];
    for (let i = 0; i < arr.length; i++) {
      let found = false;
      for (let j = 0; j < narr.length; j++) {
        if (arr[i] === narr[j]) {
          found = true;
          break;
        }
      }
      if (!found) {
        narr.push(arr[i]);
      }
    }
    console.log(narr);
  }
  rl.close();
});
