class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }
  display() {
    console.log(this.name, this.salary);
  }
}
const employee1 = new Employee("HIRAK", 50000);
const employee2 = new Employee("rahul", 60000);
employee1.display();
employee2.display();
console.log(employee1.display === employee2.display);
