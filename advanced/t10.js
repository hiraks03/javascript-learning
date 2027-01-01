function Person(name) {
  this.name = name;
}

Person.prototype.greet = function () {
  console.log("Hello " + this.name);
};

const person1 = new Person("Rahul");
const person2 = new Person("Alex");
const person3 = new Person("Hirak");

person1.greet();
person2.greet();
person3.greet();
