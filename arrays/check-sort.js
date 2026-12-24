const readline = require("readline")         //recheck
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter the numbers :", (input) => {
    let arr = input.split(" ").map(Number)
    let sorted = true
    for(let i=0;i<arr.length-1;i++){
        if(arr[i]>arr[i+1]){
            sorted = false
            break
        }
    }
    if(sorted){
        console.log("Sorted")
    } else {
        console.log("Not Sorted")
    }   
    rl.close()
}) 
