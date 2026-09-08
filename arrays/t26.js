let arr = [10, 5, 20, 8, 20, 15];

let l = arr[0];
let sl = -Infinity;

for (let i = 1; i < arr.length; i++) {
    if(arr[i]>l){
        sl = l
        l = arr[i]
    } else if(arr[i]>sl && arr[i]<l){
        sl = arr[i]
    }
}
console.log(sl);