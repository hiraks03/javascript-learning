let arr = [5, 10, 15, 20, 25];
let sum = 0
arr.forEach((element) => {
    console.log(element)
})
arr.forEach((element) => {
    console.log("Square :", element*element)
})
arr.forEach((element) => {
    sum += element
})
console.log("Sum :", sum)