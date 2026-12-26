/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function(arr, k) {
    let low = 0;
    let high = arr.length;

    while(low < high){
        const mid = Math.floor((low+high)/2);
        const missing = arr[mid] - (mid+1);
        if(missing < k){
            low = mid+1;
        }
        else{
            high = mid ;
        }
    }
    return low+k;
};