/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxVowels = function(s, k) {
    let vowels = new Set(['a','e','i','o','u']);
    let count = 0
    for(let i=0; i<k; i++){
        if(vowels.has(s[i])){
            count++;
        }
    }
    let curCount = count;
    for(let i=k; i<s.length; i++){
        
        if(vowels.has(s[i])){
            curCount++;
        }
         if(vowels.has(s[i-k])){
            curCount--;
        }
        count = Math.max(count,curCount);
    }
    return count;
};