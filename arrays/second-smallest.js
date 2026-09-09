const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output:process.stdout
})
rl.question("Enter the numbers :", (input) => {
    let arr = input.split(" ").map(Number)
    let s = arr[0]
    let ss = arr[1]
    for(let i=0;i<arr.length;i++){
        if(arr[i]<s){
            ss = s
            s = arr[i]
        } else if(arr[i]<ss && arr[i]>s){
            ss = arr[i]
        }
    }   console.log(ss)
        rl.close()
})