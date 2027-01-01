function Employee(name, salary) {
  this.name = name;
  this.salary = salary;
}
Employee.prototype.display = function () {
  console.log(this.name, this.salary);
};
const employee1 = new Employee("rahul", 50000);
const employee2 = new Employee("alex", 60000);

employee1.display();
employee2.display();