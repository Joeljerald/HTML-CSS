//1 Use map() to create a new array with each element doubled.
let arr1=[100,200,300,400,500];
let dou=arr1.map((num)=>num*2);
console.log(dou);

//2 Use filter() to create an array of only even numbers.
let arr2=[1,2,3,4,5];
let even=arr2.filter((num)=>num%2==0);
console.log(even);

//3 Use reduce() to find the total sum of numbers in an array.
let red=[1,2,3,4,5];
let add=red.reduce((total,ele)=>total+ele);
console.log(add);

//4. Remove element at index 3
let arr4 = [100, 200, 300, 400, 500];
arr4.splice(3, 1);
console.log( arr4);

// 5. Remove first occurrence of 7
let arr5 = [7, 14, 21, 7, 28];
let index = arr5.indexOf(7);
arr5.splice(index, 1);
console.log( arr5);

// 6. Replace all occurrences of 0 with 1
let arr6 = [0, 1, 0, 1, 0];
for (let i = 0; i < arr6.length; i++) {
  if (arr6[i] === 0) {
    arr6[i] = 1;
  }
}
console.log(arr6);

// 7. Insert 12 between 10 and 15
let arr7 = [5, 10, 15, 20, 25];
arr7.splice(2, 0, 12);
console.log(arr7);

// 8. Remove second-to-last element
let arr8 = [2, 4, 6, 8, 10];
arr8.splice(arr8.length - 2, 1);
console.log(arr8);


