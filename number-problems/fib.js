const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter number :", (n) => {
    for(let i=0;i<Number(n);i++){
       for(let j=0;j<i;j+i){
        console.log(i)
        console.log(j)
       } 
    }   rl.close()
})