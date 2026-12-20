/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function(nums1, nums2) {
    const setNums1 = new Set(nums1);
    const result = new Set();
    for(let each of nums2){
        if(setNums1.has(each)){
            result.add(each);

        }
    }
    return [...result];
    
};