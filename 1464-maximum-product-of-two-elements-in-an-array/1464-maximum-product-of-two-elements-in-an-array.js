/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    
    let max1=0;
    let max2=0;
    for(const no of nums){
        if(max1<no){
            max2 = max1;
            max1 = no;
        }
        else if(max2<no){
            max2 = no;
        }
    }
    return (max1-1)*(max2-1);

};