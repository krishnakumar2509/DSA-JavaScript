/**
 * @param {number[]} arr
 * @return {boolean}
 */
var canMakeArithmeticProgression = function(arr) {
    if(arr.length === 1 || arr.length === 2){
            return true;
        }
    let sorted = [...arr].sort((a,b) => a-b );
    let adjDiff = sorted[1] - sorted[0];
    for(let i=1; i<sorted.length - 1; i++){
        let curDiff = sorted[i+1] - sorted[i];
        if(curDiff !== adjDiff){
            return false;
        }
    }
    return true;
};