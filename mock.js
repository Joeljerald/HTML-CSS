// function CheckEvenOdd(n){
//     if(n%2==0){
//         console.log("Even");
//     }
//     else{
//         console.log("odd")
//     }
// }
// CheckEvenOdd(37)

// function Reverse(arr1){
//     let b=0;
//     let rev=[];
//     for(let i=arr1.length-1;i>=0;i--){
//         rev[b]=arr1[i];
//         b++
//     }
//     console.log(rev);
// }
// Reverse([1,2,3,4,55,6])

// let arr10=[1,2,3,4,56,7,89,0]
// let count=0;
// for(let i=0;i<arr10.length;i++){
//     if(arr10[i]%2==0){
//         count++
//     }
// }
// console.log(count)
 function Sum11(n){
   let res=0;
     for(let i=0;i<=n;i++){
     res+=i
     }
     console.log(res)
 }
 Sum11(5)
// let sum=0;
// for(let i=1;i<=5;i++){
//     sum+=i
// }
// console.log(sum)