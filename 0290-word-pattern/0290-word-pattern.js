/**
 * @param {string} pattern
 * @param {string} s
 * @return {boolean}
 */
var wordPattern = function(pattern, s) {

    let words = s.split(" ")
    let charMap = new Map();
    let wordMap = new Map();
    if(pattern.length !== words.length) return false;
    for(let i=0; i<pattern.length; i++){
        let char = pattern[i];
        let word = words[i];

        if(charMap.has(char) && charMap.get(char) !== word) return false;
        if(wordMap.has(word) && wordMap.get(word) !== char) return false;

        charMap.set(char,word);
        wordMap.set(word,char);
    }
    return true;
};