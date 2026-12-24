/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function(x) {
    let square = 0;
    let low = 0;
    let high = x;
    while(low <= high){
        let mid = Math.floor((low+high)/2)
        if(mid*mid <= x){
            square = mid;
            low = mid+1; 
        }
        else{
            high = mid-1;
        }
    }
    return square;
};