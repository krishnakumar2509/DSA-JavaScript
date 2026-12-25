/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var searchRange = function(nums, target) {
    function lowerBound(x){
    let low = 0;
    let high = nums.length;
    while(low < high){
        let mid = Math.floor((low+high)/2)
        if(nums[mid] < x){
            low = mid+1;
        }
        else{
            high = mid;
        }
    }
    return low;
    }
    const first = lowerBound(target);

    if( (first === nums.length) || (nums[first] !== target)){
        return [-1,-1];
    }
    const second = lowerBound(target+1)-1;
    return [first,second]
    
};