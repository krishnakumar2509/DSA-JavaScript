/**
 * @param {number[]} arr
 * @return {boolean}
 */
var uniqueOccurrences = function(arr) {
    let map = new Map();
    for(const no of arr){
        map.set(no,(map.get(no)||0)+1);
    }
    let seen = new Set();
    for(const no of map.values()){
        if(seen.has(no)){
            return false;
        }
        seen.add(no);
    }
    return true;

};
