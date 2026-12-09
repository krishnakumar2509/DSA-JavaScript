/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let seen = new Map();
    let left = 0;
    let max = 0;
    for(let i=0; i<s.length; i++){
        if(seen.has(s[i]) && seen.get(s[i]) >=left ){
            left = seen.get(s[i]) + 1;
        }
        seen.set(s[i],i);
        max = Math.max(max,i - left +1)
    }
    return max;
};