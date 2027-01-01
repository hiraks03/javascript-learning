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
  constructor(name, age, salary) {
    super(name, age);
    this.salary = salary;
  }
  introduce() {
    super.introduce();
    console.log(this.salary);
  }
}
const employee1 = new Employee("RAHUL", 22, 50000);
const employee2 = new Employee("ALEX", 24, 60000);
employee1.introduce();
employee2.introduce();
