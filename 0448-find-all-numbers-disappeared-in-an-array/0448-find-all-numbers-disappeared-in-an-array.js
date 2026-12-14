/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDisappearedNumbers = function(nums) {
    let seen = new Map();
    for(const no of nums){
        seen.set(no,true)
    }
    const missing = [];
    for(let i=1; i<=nums.length; i++){
        if(!seen.has(i)){
            missing.push(i);
        }
    }
    return missing;
};