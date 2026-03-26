//1
function checkEvenOdd(num) {
  if (num % 2 === 0) {
    console.log(num + " is Even");
  } else {
    console.log(num + " is Odd");
  }
}

checkEvenOdd(5);
checkEvenOdd(10);

//2
function SumofNum(n){
    let sum=0;
    for(let i=1;i<n;i++){
        sum+=i;
    }
    console.log("Sum of number:"+sum);
}
SumofNum(10)

//3

function fact(n){
    let result =1;
    for(let i=1;i<n;i++){
        result*=i;
    }
    console.log("Factorial of Number:"+result)
}
fact(5)