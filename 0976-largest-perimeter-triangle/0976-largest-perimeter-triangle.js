/**
 * @param {number[]} nums
 * @return {number}
 */
var largestPerimeter = function(nums) {
    let sorted = [...nums].sort((a,b) => a-b );
    for(let i=sorted.length-1; i>=2; i--){
        let perimeter = sorted[i-1] + sorted[i-2];
        if(sorted[i] < perimeter){
            return perimeter + sorted[i];
        } 
    }
    return 0;
};