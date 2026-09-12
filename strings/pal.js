//This is not valid for all palindrome words
const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter string: ", (str) => {
    let count = 0
    for(let i=0;i<str.length;i++){
        for(let j=str.length-1;j>=0;j--){
            if(str[i]===str[j]){
                count++
            }
        }
    }if(count===(2*str.length)-1){
        console.log("Palindrome")
    } else {
        console.log("Not Palindrome")
    }   rl.close()
})