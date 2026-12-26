//Binary Search -> It is the efficient way to search an element in a Sorted list or array , in this search approach the list is continuesly divided
//until the element is found 

//Q) Find the index no if it is present in the array [1,2,3,4,5,6,7,8,9,10,11] is 8 present there ? 

function BinarySearch(nums, target) {
    let left = 0;
    let right = nums.length - 1;
    
    while (right >= left) {
        const middle = Math.floor((left + right) / 2);
        if (target < nums[middle]) {
            right = middle - 1;
        }
        else if(target == nums[middle]){
            return middle;
        }
        else{
            left = middle+1;
        }
    }
    return -1;
}
let nums=[1,2,3,4,5,6,7,8,9,10,11];
let res = BinarySearch(nums,12);
console.log(res);