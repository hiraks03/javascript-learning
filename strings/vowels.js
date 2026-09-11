const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter string: ", (str) => {
    let vowels = ["a","e","i","o","u"]
    let count = 0
    for(let i=0;i<str.length;i++){
        for(let j=0;j<vowels.length;j++){
            if(str[i]===vowels[j]){
                count++
            }
        }
    }   console.log(count)
        rl.close()
})