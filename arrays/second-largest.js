const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter the numbers :", (input) => {
    let arr = input.trim().split(/\s+/).map(Number)
    let l = -Infinity
    let sl = -Infinity
    for(let i=0;i<arr.length;i++){
        if(arr[i]>l){
            sl = l
            l = arr[i]
        } else if(arr[i]>sl && arr[i]<l){
            sl = arr[i]
        }
    }       if (sl === -Infinity) {
        console.log("Second largest does not exist");
    } else {
        console.log("Second largest =", sl);
    }
            rl.close()
})