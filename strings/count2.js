const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter string: ", (str) => {
    let count = 0
    let ncount = 0
    for(let i=0;i<str.length;i++){
        if(str[i]>="A" && str[i]<="Z"){
            count++
        } if (str[i]>="a" && str[i]<="z"){
            ncount++
        }
    }   console.log("Uppercase :", count)
        console.log("Lowercase :", ncount)
        rl.close()
})