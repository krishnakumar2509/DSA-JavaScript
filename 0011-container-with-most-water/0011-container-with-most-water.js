/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function(height) {
    let left = 0;
    let right = height.length - 1;
    let best = 0;
    
    while(left < right){
        let width = right - left;
        let height1 = Math.min(height[right],height[left]);

        best = Math.max(best, width * height1);

        if(height[right] > height[left]){
            left++;
        }
        else{
            right--;
        }
    }
    return best;
};