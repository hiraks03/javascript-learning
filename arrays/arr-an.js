let arr = [12, 5, 8, 21, 3, 16, 9, 21, 4];
let l = arr[0]
let sl = arr[0]
let sum = 0
let narr = []
for(let i=0;i<arr.length;i++){
    if(arr[i]>l){
        l = arr[i]
    } else if(arr[i]<sl){
        sl = arr[i]
    }  sum += arr[i]
} 
let avg = sum/arr.length
for(let j=0;j<arr.length;j++){
    if(arr[j]>avg){
        narr.push(arr[j])
    }
}   console.log(l)
    console.log(sl)
    console.log(sum)
    console.log(avg)
    console.log(narr)
    console.log(narr.length)