const parent = {
  city: "Delhi",
};

const child = Object.create(parent);

child.name = "Rahul";

console.log(Object.hasOwn(child, "name"));
console.log(Object.hasOwn(child, "city"));
console.log("name" in child);
console.log("city" in child);
