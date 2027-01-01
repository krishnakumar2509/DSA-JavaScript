/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
var removeElement = function(nums, val) {
    
    let k = 0;
    for(let right=0; right < nums.length; right++){
        if(nums[right] !== val){
            nums[k] = nums[right]
            k++;
        }
    }
    return k;
};