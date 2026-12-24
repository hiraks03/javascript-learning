let result = "";
for (let i = 5; i >= 1; i--) {
  result = "";
  for (let j = 0; j < i; j++) {
    result += "*";
  }
  console.log(result);
}
