const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.question("Enter n :", (n) => {
  rl.question("Enter array :", (input) => {
    rl.question("Search :", (search) => {
      if (
        n.trim().length === 0 ||
        input.trim().length === 0 ||
        search.trim().length === 0
      ) {
        console.log("INVALID INPUT");
      } else {
        let arr = input.trim().split(/\s+/).map(Number);
        let size = Number(n);
        if (size === arr.length) {
          let found = false;
          let target = Number(search);
          for (let i = 0; i < size; i++) {
            if (arr[i] === target) {
              console.log("Found", i);
              found = true;
              break;
            }
          }
          if (found === false) {
            console.log("Not found");
          }
        } else {
          console.log("INVALID ARRAY SIZE");
        }
      }
      rl.close();
    });
  });
});
