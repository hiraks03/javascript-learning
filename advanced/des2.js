let user = {
  name: "Rahul",
  address: {
    city: "Delhi",
    country: "India",
  },
};
let user2 = {
  name: "Hirak",
  address: {
    city: "Sikar",
    country: "India",
  },
};
function displayUser({ name, address: { city, country } }) {
  console.log(name);
  console.log(city);
  console.log(country);
}
displayUser(user2);
displayUser(user);
