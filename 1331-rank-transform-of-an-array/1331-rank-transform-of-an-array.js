/**
 * @param {number[]} arr
 * @return {number[]}
 */
var arrayRankTransform = function(arr) {
    let sorted = [...arr].sort((a,b)=> a-b)
    let map = new Map();
    let rank = 1;
    for(const no of sorted){
        if(!map.has(no)){
            map.set(no,rank);
            rank++;
        }
    }
    return arr.map(ar => map.get(ar))
};