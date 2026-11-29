/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArrayByParity = function(nums) {
    let left = 0;
    let right = 0;
    while(right<nums.length){
        if(nums[right] % 2 === 0){
            [nums[left],nums[right]] = [nums[right],nums[left]];
            right = left+1;
            left++;
            
        }
        else{
            right++;
        }
    }
    return nums;
};