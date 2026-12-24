const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter string: ", (str) => {
    let freq = {}
    let mstr = ""
    for(let i=0;i<str.length;i++){
        let ch = str[i]
        if(ch===" "){
            mstr+=ch
            continue
        }
        if(!freq[ch]){
            freq[ch]=1
            mstr+=ch
        }
    }
    console.log(mstr)
    rl.close()
})