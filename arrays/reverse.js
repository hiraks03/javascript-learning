const { stderr, stdin, stdout } = require("process")
const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter n :", (n) => {
    rl.question("Enter the numbers :", (input) => {
        let arr = input.split(" ").map(Number)
        let rev = []
        for(let i=arr.length-1;i>=0;i--){
            rev.push(arr[i])
        }   console.log("Reversed =", rev)
            rl.close()
    })
})