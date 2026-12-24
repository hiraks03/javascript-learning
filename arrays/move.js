const readline = require("readline") //moves all 0 to the end
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter the numbers :", (input) => {
    let arr = input.split(" ").map(Number)
    let result = []
    let count = 0
    for(let i=0;i<arr.length;i++){
        if(arr[i]!==0){
            result.push(arr[i])
        } else {
            count++
        }
    }
     for(let i=0;i<count;i++){
        result.push(0)
     }  
       console.log(result)
       rl.close()
}) 

