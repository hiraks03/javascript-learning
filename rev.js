//revision file
let user1 = {
  name: "Alex"
};

let user2 = {
  name: "Rahul"
};

function display() {
  console.log(this.name);
}

let result = display.bind(user1)

result.call(user2)