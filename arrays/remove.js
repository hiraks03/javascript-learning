const readline = require("readline") //removes recurring numbers
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter the numbers :", (input) => {
    let arr = input.split(" ").map(Number)
    let narr = []
    for(let i=0;i<arr.length;i++){
        let found = false
        for(let j=0;j<narr.length;j++){
        if(arr[i]===narr[j]){
            found = true
        }
      }  if(found===false){
            narr.push(arr[i])
        }
   }   console.log(narr)
       rl.close()
})