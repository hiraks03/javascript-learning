const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter string: ", (str) => {
    let w = ""
    for(let i=str.length-1;i>=0;i--){
        w += str[i]
    } console.log(w)
      rl.close()
})