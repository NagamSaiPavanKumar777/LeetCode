/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    const result = new Map();
    const majorityCount = Math.floor(nums.length / 2);
    for(let each of nums){
        let count = (result.get(each) || 0) + 1;
        result.set(each,count);
        if(count > majorityCount) return each;
    }
};