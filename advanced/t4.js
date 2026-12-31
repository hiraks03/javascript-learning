function introduce(city, country) {
  console.log(this.name);
  console.log(city, country);
}
let person1 = {
  name: "Rahul",
};

let person2 = {
  name: "Alex",
};
let person3 = {
  name: "Hirak",
};
introduce.call(person1, "delhi", "india");
introduce.apply(person2, ["kolkata", "india"]);
let newFunction = introduce.bind(person3);
newFunction("Jaipur", "India");
