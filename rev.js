//revision file
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  introduce() {
    console.log(this.name, this.age);
  }
}
class Employee extends Person {
  constructor(name, age, salary, department) {
    super(name, age);
    this.salary = salary;
    this.department = department;
  }
  showDetails() {
    console.log(this.name, this.age, this.salary, this.department);
  }
  introduce() {
    super.introduce();
    console.log("I work in the", this.department, "department");
  }
}
const employee1 = new Employee("rahul", 22, 50000, "engineering");
const employee2 = new Employee("alex", 24, 60000, "marketing");
employee1.introduce();
employee2.introduce();
employee1.showDetails();
employee2.showDetails();
console.log(employee1 instanceof Employee);
console.log(employee1 instanceof Person);
console.log(Object.hasOwn(employee1, "salary"));
console.log(Object.hasOwn(employee1, "introduce"));
