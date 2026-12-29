function createAccount() {
  let balance = 1000;
  return function (amount) {
    balance += amount;
    return balance;
  };
}
let account = createAccount();
console.log(account(500));
console.log(account(200));
console.log(account(1000));
