/**
 * @param {number[]} nums
 * @param {number} goal
 * @return {number}
 */
var numSubarraysWithSum = function(nums, goal) {
    let seen = new Map();
    let sum = 0;
    let count = 0;

    seen.set(0,1);
    for(let ch of nums){
        sum+=ch;
        if( seen.has(sum - goal)){
        count+= seen.get((sum - goal)||0);
        }
        seen.set(sum, (seen.get(sum)||0)+1);
    }
    return count;
};