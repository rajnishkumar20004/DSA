// leet code #01
// can be solved by two approaches brutforce and hashing do both.
// brutforce worst O(n) you can do and hashing the best you can do O(1). 


function twosum(nums,target){
    let map = new Map();
    for(i=0;i<nums.length;i++){
        const needed=target-nums[i];
        if(map.has(needed)){
            return [map.get(needed),i];
        }
        map.set(nums[i],i);
    }
};
const nums = [2,3,4,5,5,8,3];
let res = twosum(nums,10);
console.log(res);
