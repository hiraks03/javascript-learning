const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Enter first string: ", (str) => {
    rl.question("Enter second string :", (nstr) => {
        let freq = {}
        for(let i=0;i<str.length;i++){
            let ch = str[i]
            if(freq[ch]){
                freq[ch]++
            } else {
                freq[ch] = 1
            }
        }
        let nfreq = {}
        for(let i=0;i<nstr.length;i++){
            let ch = nstr[i]
            if(nfreq[ch]){
                nfreq[ch]++
            } else {
                nfreq[ch] = 1
            }
        }
        let isAnagram = true
        if(str.length!==nstr.length){
            isAnagram = false
        } else {
            for(let key in freq){
            if(freq[key]!==nfreq[key]){
            isAnagram = false
            break
        } 
      }
    }
            if(isAnagram){
                console.log("Anagram")
            } else {
                console.log("Not Anagram")
            }   rl.close()
    }) 
})