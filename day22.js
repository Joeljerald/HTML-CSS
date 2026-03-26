function FindSmall(arr){
    let small=arr[0];
    for(let i=0;i<arr.length;i++){
        if(small>arr[i]){
            small=arr[i];
        }
    }
    console.log("Small number in a array: "+small);
    let secondsmall=arr[0];
    for(let j=0;j<arr.length;j++){
        if(arr[j]>small && arr[j]<secondsmall ){
        secondsmall=arr[j];
        }
    }
    console.log("Second Smallest: "+secondsmall);
}
FindSmall([10,20,5,4,50,2]);

//reverse

let arr6=[10,2,3,5,6,7]
let rev=[]
let j=0;
for(let i=arr6.length-1;i>=0;i--){
    rev[j]=arr6[i];
    j++;
}
console.log(rev)

//duplicate using include

let arrdup = [1,23,5,1,3,45,3,4,5];
let nondup = [];
let j1=0;

for (let i = 0; i < arrdup.length; i++) {
    if (!nondup.includes(arrdup[i])) {
        nondup[j1]=arrdup[i];
        j1++;
    }
}

console.log(nondup);

//duplicate using index of

let dup=[1,2,3,4,1,2,67,2,4,3]
let non=[];
let j2=0;
for(let i=0;i<dup.length;i++){
    if(non.indexOf(dup[i])==-1){
        non.push(dup[i]);
    }
}
console.log(non)

//
function Sum1(n){
    let sum=0;
    for(let i=0;i<n.length;i++){
        sum+=n[i];
    }
    console.log(sum);
}
Sum1([1,2,3,4])

//
function Div(n){
    if(n%5==0){
        console.log("It is divisible by 5")
    }

}
Div(10)

function div(n){
    for(let i=0;i<n.length;i++){
        if(n[i]%5==0){
            console.log(n[i]);
        }
    }
}
div([10,20,3,4,2,5])
// arr.map((arr9)=>arr9+5)

let co=[2,4,45]
let count=0;
for(let i=0;i<co.length;i++){
    if(co[i]%2==0){
        count++;
    }
}
console.log(count);

