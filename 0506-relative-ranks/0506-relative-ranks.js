/**
 * @param {number[]} score
 * @return {string[]}
 */
var findRelativeRanks = function(score) {
    const sorted = [...score].sort((a,b)=> b-a);
    let map = new Map();
    let medals = ["Gold Medal","Silver Medal","Bronze Medal","4","5"];
    for(let i=0; i<sorted.length; i++){
        let rank;
        if(i === 0){
            rank = "Gold Medal";
        }
        else if(i === 1){
            rank = "Silver Medal";
        }
        else if(i === 2){
            rank = "Bronze Medal";
        }
        else{
            rank = String(i+1);
        }
        map.set(sorted[i],rank);
    }
    let result = [];
    for(let j=0; j<sorted.length; j++){
        result.push(map.get(score[j]))
    }
    return result;
};