const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter string: ", (str) => {
    let freq = {}
    for(let i=0;i<str.length;i++){
        let ch = str[i]
        if(freq[ch]){
            freq[ch]++
        } else {
            freq[ch] = 1
        }
    }
    let nstr = ""
    for(let key in freq){
            nstr += key
    }
    console.log(nstr)
    rl.close()
})