/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function(s) {
    const result = new Map();
    for(let char of s){
        result.set(char,(result.get(char) || 0) + 1);
    }
    for(let i = 0;i < s.length;i++){
        if(result.get(s[i]) === 1) return i;
    }
    return -1;
    
};