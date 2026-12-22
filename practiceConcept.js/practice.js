/*this will make u understand loops ifelse function array understand.*/


//create a function to greet specific people.
//create a function to find if a persion is eligble to vote or not.
//write a function that searches for an element in an array and returns the index, if the element is not present then just return -1.
// //write a function that returns the number of negative numbers in an array.

// sum of all elements with the help of an array 

/* given an integer n , return true if it is a power of two other wise
 , return false. */ 

//  function poweroftwo(n){
//     if(n%2==0){
//         return true;
//     } else {return false;}
//  }
//  i have to find the pattern in the problem.
// divide it multiple time by 2 if at the end it comes to 
// isequal to 1 then it mean it is a divisible of 2 else it is not

function poweroftwo(n){
    if (n/2===1) return true; //base case 
    
    if(n<1 || n%2!==0) return false;
    return poweroftwo(n/2);
 
}
let res = poweroftwo(128);
console.log(res);