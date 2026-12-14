/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxConsecutiveOnes = function(nums) {

    let count = 0;
    let curCount = 0;
    for(let i=0; i<nums.length; i++){
        
        if(nums[i] === 1){
           curCount++;
        }
        count = Math.max(count,curCount);
        if(nums[i] === 0){
            curCount = 0;
        }
        

    }
    return count;
};