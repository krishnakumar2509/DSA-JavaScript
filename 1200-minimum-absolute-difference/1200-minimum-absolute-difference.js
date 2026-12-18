/**
 * @param {number[]} arr
 * @return {number[][]}
 */
var minimumAbsDifference = function(arr) {
    let minDif = Infinity;
    let curDif = 0;
    let sorted = [...arr].sort((a,b)=>a-b);
    for(let i=0; i<arr.length - 1; i++){
        curDif = Math.abs(sorted[i] - sorted[i+1]);
        minDif = Math.min(minDif,curDif);
    }
    let result = [];
    for(let j=0; j<sorted.length-1; j++){
        curDif = Math.abs(sorted[j] - sorted[j+1]);
        if(curDif === minDif){
            result.push([sorted[j],sorted[j+1]])
        }
    }
    return result;
};