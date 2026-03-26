//1.replace
function replace(n){
    n[1]=20;
    console.log(n)
}
n=[1,2,3,4,5]
replace(n);

//insert

function AddEle(n){
    n.push(7,8);
    console.log(n);
}
n=[1,2,3,4,5]
AddEle(n);

//insert element at first

function begin(n){
    n.unshift(99)
    console.log(n);
}
begin([1,2,3,4])

//delete the first element

function DelFirstEle(n){
    n.pop();
    console.log(n);
}
DelFirstEle([1,2,3,4,5,6])
// 
let arr = [10, 20, 30, 40];

arr.splice(0, 1, 25);

console.log(arr);

//
let nums=[1,2,3,4,5]
let Add=nums.map(num=>num+2);
console.log("Add",Add);
console.log(nums)

//
let arr7=[3,6,9,12,15];
let great=arr7.filter((arr0)=>arr0>6);
let doub=great.map((num)=>num*2);
console.log(doub);
let product=arr7.reduce((product,n)=>product*n);
console.log(product);

let fruits=["apple","bannana","orange"]
console.log(fruits.indexOf("apple"));

console.log(fruits.includes("apple"));
console.log(fruits.includes("pineapple"));
if(!fruits.includes("pineapple")){
    fruits.push("pineapple")
}