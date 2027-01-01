const userPrototype = {
  greet() {
    console.log("welcome to javascript");
  },
};
const user = Object.create(userPrototype);
user.name = "rahul";

user.greet();
console.log(user.name);
