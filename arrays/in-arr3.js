const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter n: ", (n) => {
    rl.question("Enter array: ", (input) => {
        let arr = input.split(" ").map(Number)
        let result = []
        for(let i=0;i<Number(n);i++){
            result.push(arr[i])
        }
        console.log(result)
        rl.close()
    })
})