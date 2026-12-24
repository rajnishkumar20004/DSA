// leet code - 509
// what is a fibonacci series  --> every number is the sum of the previous two number.
//  example of a fibonacci series - 0,1,1,2,3,5,8,13,21,34.....

//Q) you will be given a number n find the value of the number at nth postion in the series.
//Can be done by two approaches  

function fibonacci(n){
    if (n<=1) return n;
    return fibonacci(n-1) + fibonacci(n-2);
}

let res = fibonacci(6);
console.log(res);