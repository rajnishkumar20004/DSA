//Linear search -> is a basic teachinique in a list or in a array where we search an element on by one in order from the begining. 

//Q) Find either the element 4 is present in the araay [8,2,3,5,7,8,4,3] if yes return its index else return -1.

function linearsearch(nums,target){
    for(i=0;i<nums.length;i++){
        if(nums[i]==target) return i;
    }
    return -1;
}
let nums = [8,2,3,5,7,8,4,3];
let res = linearsearch(nums,4) ;
console.log(res);