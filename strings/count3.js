const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter the string :", (str) => {
    let freq = {}
    for(let i=0;i<str.length;i++){
        let ch = str[i]
        if(ch===" "){
            continue
        }
        if(freq[ch]){
            freq[ch]++
        } else {
            freq[ch] = 1
        }
    }
    let count = 0
    for(let key in freq){
       count++ 
    }  console.log(count)       
    rl.close()
})