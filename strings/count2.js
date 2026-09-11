const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter string: ", (str) => {
    let count = 0
    let ncount = 0
    let space = " "
    for(let i=0;i<str.length;i++){
        if(str[i]===str[i].toUpperCase() && str[i]!==space){
            count++
        } if (str[i]===str[i].toLowerCase() && str[i]!==space){
            ncount++
        }
    }   console.log("Uppercase :", count)
        console.log("Lowercase :", ncount)
        rl.close()
})