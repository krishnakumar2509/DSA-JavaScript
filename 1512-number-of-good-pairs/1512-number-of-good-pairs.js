/**
 * @param {number[]} nums
 * @return {number}
 */
var numIdenticalPairs = function(nums) {
    let map = new Map();
    let result = 0;
    for(const ch of nums){
        let seen = map.get(ch) || 0;
        result+=seen;
        map.set(ch,seen+1)

    }
    return result;
}; 