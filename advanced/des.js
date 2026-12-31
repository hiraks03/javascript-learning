let employee = {
  name: "John",
  job: {
    title: "Developer",
    department: {
      name: "Engineering",
    },
  },
};
let {
  name: employeeName,
  job: {
    title: jobTitle,
    department: { name: departmentName },
  },
} = employee;
console.log(employeeName, jobTitle, departmentName);
