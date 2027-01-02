const promise = new Promise((resolve, reject) => {
  let paymentSuccessful = true;

  if (paymentSuccessful) {
    resolve("Payment successful");
  } else {
    reject("Payment failed");
  }
});
promise
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });
