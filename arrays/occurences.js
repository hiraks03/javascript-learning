const { stdin } = require("process")
const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter n :", (n) => {
    rl.question("Enter the numbers :", (input) => {
        rl.question("Count Occurences :", (occ) => {
            let arr = input.split(" ").map(Number)
            let count = 0
            for(let i=0;i<arr.length;i++){
                if(arr[i]===Number(occ)){
                    count++
                }
            }   console.log("Occurrences :", count)
                rl.close()
        })
    })
})