let user = {
  name: "Alex",
  age: 22,
  isRegistered: true,
};
let { name, age, isRegistered } = user;
const promise = new Promise((resolve, reject) => {
  if (isRegistered) {
    resolve(`Welcome ${name}`);
  } else {
    reject("User not registered");
  }
});
promise
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });