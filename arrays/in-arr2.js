const fs = require("fs"); //use ctrl+d for input
const input = fs.readFileSync(0, "utf8").trim().split(/\s+/);
let index = 0;
let n = Number(input[index++]);
let arr = [];
for (let i = 0; i < n; i++) {
  arr.push(Number(input[index++]));
}
console.log(arr);
