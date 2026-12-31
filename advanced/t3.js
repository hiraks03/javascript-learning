let employee = {
  name: "John",
  department: {
    team: {
      name: "Engineering",
    },
  },
};
let a = employee?.name;
let b = employee?.department?.team?.name;
let c = employee?.department?.manager?.name ?? "Not assigned";
console.log(a);
console.log(b);
console.log(c);
