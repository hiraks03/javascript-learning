const promise = new Promise((resolve, reject) => {
  resolve(10);
});

promise
  .then((num) => {
    console.log(num);
    return num * 2;
  })
  .then((num) => {
    console.log(num);
    return num + 5;
  })
  .then((num) => {
    console.log(num);
  });