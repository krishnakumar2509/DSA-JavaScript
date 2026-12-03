/**
 * @param {number[]} nums
 * @return {number[]}
 */
var frequencySort = function(nums) {
    let map = new Map();
    for(const no of nums){
        map.set(no,(map.get(no)||0)+1);
    }
    let sorted = [...map].sort((a,b) => {
        if(a[1] === b[1]){
            return b[0] - a[0]
        }
        else{
            return a[1] -b[1]
        }});
    
    let result = [];
    for(let [no,count] of sorted){
        while(count > 0){
            result.push(no);
            count--;
        }
    }
    return result;
};