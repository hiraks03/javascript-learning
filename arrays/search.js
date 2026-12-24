const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter n :", (n) => {
    rl.question("Enter array :", (input) => {
        rl.question("Search :", (search) => {
            let arr = input.trim().split(/\s+/).map(Number)
            let found = false
            for(let i=0;i<Number(n);i++){
                if(arr[i]===Number(search)){
                    console.log("Found")
                    found = true
                    break
                } 
             }   if(found===false){
                console.log("Not found")
            }
             rl.close()
        })
    })
})