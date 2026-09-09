const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter the numbers :", (input) => {
    let arr = input.split(" ").map(Number)
    let l = arr[0]
    let sl = -Infinity
    for(let i=0;i<arr.length;i++){
        if(arr[i]>l){
            sl = l
            l = arr[i]
        } else if(arr[i]>sl && arr[i]<l){
            sl = arr[i]
        }
    }       console.log(sl)
            rl.close()
})