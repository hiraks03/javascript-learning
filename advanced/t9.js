const parent = {
  greet() {
    console.log("Hello");
  },
};

const child = {};

child.__proto__ = parent;

child.greet();
console.log(Object.getPrototypeOf(child) === parent);
