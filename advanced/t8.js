const vehiclePrototype = {
  wheels: 4,
  start() {
    console.log("engine started");
  },
};
const car = Object.create(vehiclePrototype);
car.brand = "honda";

console.log(car.brand);
console.log(car.wheels);
console.log(Object.hasOwn(car, "wheels"));
console.log("start" in car);
