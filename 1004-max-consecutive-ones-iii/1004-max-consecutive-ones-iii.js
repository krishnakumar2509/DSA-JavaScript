/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestOnes = function(nums, k) {
    let zeroCount = 0;
    let maxCount = 0;
    let start = 0;
    for(let end=0; end<nums.length; end++){
        if(nums[end] === 0) zeroCount++;
        while(zeroCount > k){
            if(nums[start] === 0){
                zeroCount--;
            }
            start++;
        }
        maxCount = Math.max(maxCount,end - start + 1)
    }
    return maxCount;
};