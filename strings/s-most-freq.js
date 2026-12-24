const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter string: ", (str) => {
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
        let max = 0
        let sl = -Infinity
        for(let key in freq){
            if(freq[key]>max){
                sl = max
                max = freq[key]
            } else if(freq[key]>sl && freq[key]<max){
                sl = freq[key]
            }
        }
        for(let key in freq){
            if(freq[key]===sl){
                console.log(key)
                //break
            }
        }
        rl.close()
    })