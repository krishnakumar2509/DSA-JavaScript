/**
 * @param {string} s
 * @return {number[][]}
 */
var largeGroupPositions = function(s) {
    let left = 0;
    let result =[];
    for(let i=1; i<=s.length; i++){
        if(i === s.length || s[i] !== s[left]){
            if(i - left >= 3){
                result.push([left,i-1])
            }
            left = i;
        }
    }
    return result;
};