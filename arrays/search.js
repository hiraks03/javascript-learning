const { stdin, stdout } = require("process")
const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter n :", (n) => {
    rl.question("Enter array :", (input) => {
        rl.question("Search :", (search) => {
            let arr = input.split(" ").map(Number)
            let count = 0
            for(let i=0;i<arr.length;i++){
                if(arr[i]===Number(search)){
                    console.log("Found")
                } if(arr[i]!==Number(search)) {
                    count++
                } if(count===arr.length){
                    console.log("Not Found")
                }
            }    rl.close()
        })
    })
})