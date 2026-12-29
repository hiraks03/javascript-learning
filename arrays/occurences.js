const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.question("Enter n :", (n) => {
  rl.question("Enter the numbers :", (input) => {
    rl.question("Count Occurences :", (occ) => {
      if (
        n.trim().length === 0 ||
        input.trim().length === 0 ||
        occ.trim().length === 0
      ) {
        console.log("NO INPUT");
      } else {
        let arr = input.trim().split(/\s+/).map(Number);
        let count = 0;
        let size = Number(n);
        let target = Number(occ);
        if (size === arr.length) {
          for (let i = 0; i < size; i++) {
            if (arr[i] === target) {
              count++;
            }
          }
          console.log("Occurrences :", count);
        } else {
          console.log("INVALID ARRAY SIZE");
        }
      }
      rl.close();
    });
  });
});
