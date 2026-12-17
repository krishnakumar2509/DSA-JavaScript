/**
 * @param {number[]} nums
 * @return {number[]}
 */
var leftRightDifference = function(nums) {
    let total = 0;
    for(const no of nums) total+=no;

    let result = [];
    let leftSum = 0;
    let rightSum = 0;
    for(let i=0; i<nums.length; i++){
        rightSum = total - leftSum - nums[i];
        result.push(Math.abs(leftSum - rightSum))
        leftSum+=nums[i];
    }
    return result;
  
};