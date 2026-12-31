let student = {
  name: "Rahul",
  marks: {
    maths: 80,
    science: 90,
  },
};
let copy = structuredClone(student);
copy.name = "Hirak";
copy.marks.maths = 100;
console.log(student);
console.log(copy);
