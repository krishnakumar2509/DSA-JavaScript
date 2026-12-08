/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxVowels = function(s, k) {
    let isVowel = c => 'aeiou'.includes(c);
    let count = 0;
    for(let i=0; i<k; i++){
        if(isVowel(s[i])){
            count++;
        }
    }
    let curCount = count;
    for(let i=k; i<s.length; i++){
        
        if(isVowel(s[i])){
            curCount++;
        }
         if(isVowel(s[i-k])){
            curCount--;
        }
        count = Math.max(count,curCount);
    }
    return count;
};