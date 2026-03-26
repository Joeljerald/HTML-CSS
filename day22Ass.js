//1
function removeDuplicates(arr) {
    let unique = [];

    for (let i = 0; i < arr.length; i++) {
        if (unique.indexOf(arr[i]) === -1) {
            unique[unique.length]=arr[i];
        }
    }

    return unique;
}

let arr = [10, 20, 10, 30, 20, 40];
console.log(removeDuplicates(arr));

//2
function countEven(arr) {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            count++;
        }
    }
    return count;
}
let nums = [1, 2, 3, 4, 6, 7, 8];
console.log("Even Number : ",countEven(nums));