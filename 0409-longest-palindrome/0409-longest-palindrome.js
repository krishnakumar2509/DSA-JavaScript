/**
 * @param {string} s
 * @return {number}
 */
var longestPalindrome = function(s) {
    let map = new Map();
    let length = 0;
    let hasOdd = false;
    for(const ch of s){
        map.set(ch,(map.get(ch)||0)+1);
    }

    for(const count of map.values()){
        length += Math.floor(count/2) * 2;

        if(count % 2 !== 0){
            hasOdd = true;
        }

    }
    return length + (hasOdd ? 1 : 0);
};