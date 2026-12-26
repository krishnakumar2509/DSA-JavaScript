/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function(arr, k) {
    let left = 1;
   
    const smallK = [];
    while(smallK.length < k){
        if(!arr.includes(left)){
            smallK.push(left);
        }
        left++;
    }
    return smallK.pop();
};