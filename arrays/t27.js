let a = [5, 2, 8, 1, 9, 3];
let l = a[0]
let sl= a[0]
for(let i=0;i<a.length;i++){
    if(a[i]>l){
        l = a[i]
        } else if(a[i]<sl){
            sl = a[i]
        }
    
}console.log(l)
console.log(sl)
 