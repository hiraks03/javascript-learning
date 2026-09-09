const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout  
})
rl.question("Enter n :", (n) => {
    rl.question("Enter array :", (input) => {
        let arr = input.split(" ").map(Number)
        let sum = 0
        let l = arr[0]
        let s = arr[0]
        let sl = -Infinity
        let even = 0
        let pos = 0
        let neg = 0
        for(let i=0;i<arr.length;i++){
            sum += arr[i]
            if(arr[i]>l){
                sl = l
                l = arr[i]
            }if(arr[i]>sl && arr[i]<l){
                sl = arr[i]
            }if(arr[i]<s){
                s = arr[i]
            }if(arr[i]%2===0){
                even++
            }if(arr[i]>0){
                pos++
            }if(arr[i]<0){
                neg++
            } 
        } console.log("Sum =", sum)
              console.log("Largest =", l)
              console.log("Second Largest =", sl)
              console.log("Smallest =", s)
              console.log("Even :", even)
              console.log("Positive :", pos)
              console.log("Negative :", neg)
              rl.close()
    })
})