let arr = [4, 7, 2, 7, 9, 4, 7, 1, 9, 3];
let even = 0
let odd = 0
let l = arr[0]
let sl = arr[0]
let sum = 0
let narr = []
for(let i=0;i<arr.length;i++){
    if(arr[i]%2===0){
        even++
    } if(arr[i]%2!==0){
        odd++
    } if(arr[i]>l){
        l = arr[i]
    } if(arr[i]<sl){
        sl = arr[i]
    } if(arr[i]>5){
        narr.push(arr[i])
    } sum += arr[i]
}   console.log(even)
    console.log(odd)
    console.log(l)
    console.log(sl)
    console.log(sum)
    console.log(narr)
    console.log(narr.length)