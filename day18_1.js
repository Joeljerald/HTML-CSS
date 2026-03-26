// 1
let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
console.log(fruits);

// 2
console.log("First:", fruits[0]);
console.log("Last:", fruits[fruits.length - 1]);

// 3
console.log("Length:", fruits.length);

// 4
fruits.push("Pineapple");
console.log(fruits);

// 5
fruits.pop();
console.log(fruits);

// 6
fruits.unshift("Strawberry");
console.log(fruits);

// 7
fruits.shift();
console.log(fruits);

// 8
fruits[1] = "Kiwi";
console.log(fruits); 

// 11
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
// 12
for (let fruit of fruits) {
  console.log(fruit);
}
