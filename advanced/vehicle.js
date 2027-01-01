class Vehicle {
  start() {
    console.log("vehicle started");
  }
}
class Car extends Vehicle {
  start() {
    super.start();
    console.log("car engine running");
  }
}
const car = new Car();
car.start();
