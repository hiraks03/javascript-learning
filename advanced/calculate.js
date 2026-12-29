function calculate(a, b, operation) {
  return operation(a, b);
}
function subtract(x, y) {
  return x - y;
}
console.log(
  calculate(10, 5, function (a, b) {
    return a + b;
  }),
);
console.log(calculate(10, 5, (a, b) => a * b));
console.log(calculate(10, 5, subtract));
