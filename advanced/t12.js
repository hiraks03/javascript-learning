const grandparent = {
  country: "India"
};

const parent = Object.create(grandparent);
parent.city = "Delhi";

const child = Object.create(parent);
child.name = "Rahul";

console.log(child.name);
console.log(child.city);
console.log(child.country);

console.log(Object.hasOwn(child, "country"));
console.log("country" in child);