const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter n: ", (n) =>{
    rl.question("Enter array: ", (input) =>{
        let arr = input.split(" ").map(Number)
        let sum = 0
        for(let i=0;i<n;i++){
            sum += arr[i]
        }
        console.log("Sum =", sum)
        rl.close()
    })
})