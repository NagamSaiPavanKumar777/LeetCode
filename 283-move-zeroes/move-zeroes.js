/**
 * @param {number[]} arr
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function(arr) {
    let insertPos = 0;
    for(let i = 0;i < arr.length;i++){
        if(arr[i] === 0) continue;
        else{
            [arr[i],arr[insertPos]] = [arr[insertPos],arr[i]];
            insertPos++;
        }
    }
    return arr;
};