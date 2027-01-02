//revision file
const promise = new Promise((resolve, reject) => {
  resolve(10);
});

promise
  .then((num) => {
    return num * 2;
  })
  .then((num) => {
    throw new Error("Something went wrong");
  })
  .then((num) => {
    console.log(num);
  })
  .catch((error) => {
    console.log(error.message)
  })
  