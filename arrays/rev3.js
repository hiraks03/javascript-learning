const fs = require("fs");
const raw = fs.readFileSync(0, "utf8").trim();
if (raw.length === 0) {
  console.log("INVALID INPUT");
} else {
  const input = raw.split(/\s+/);
  let index = 0;
  let n = Number(input[index++]);
  let arr = [];
  for (let i = 0; i < n; i++) {
    arr.push(Number(input[index++]));
  }
  if (arr.length !== n || input.length !== n + 1) {
    console.log("INVALID ARRAY SIZE");
  } else {
    let left = 0;
    let right = arr.length - 1;
    while (left < right) {
      let temp = arr[left];
      arr[left] = arr[right];
      arr[right] = temp;
      left++;
      right--;
    }
    console.log(arr);
  }
}
