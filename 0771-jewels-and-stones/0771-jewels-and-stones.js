/**
 * @param {string} jewels
 * @param {string} stones
 * @return {number}
 */
var numJewelsInStones = function(jewels, stones) {
    let map = new Map();
    for(const ch of jewels){
        map.set(ch,(map.get(ch)||0)+1);
    }
    let count = 0;
    for(const ch of stones){
        if(map.get(ch)){
            count++
        }
    }
    return count;
};