/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
    const resSet = new Set(nums);
    for(let i = 0;i <= nums.length;i++){
        if(!resSet.has(i)){
            return i;
        }
    }
};