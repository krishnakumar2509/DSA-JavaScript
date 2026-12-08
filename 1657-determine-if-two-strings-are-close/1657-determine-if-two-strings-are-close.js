/**
 * @param {string} word1
 * @param {string} word2
 * @return {boolean}
 */
var closeStrings = function(word1, word2) {
    let map1 = new Map();
    let map2 = new Map();

    if(word1.length !== word2.length) return false;

    for(const ch of word1){
        map1.set(ch,(map1.get(ch)||0)+1);
    }
    for(const ch of word2){
        map2.set(ch,(map2.get(ch)||0)+1);
    }

    let sorted1 = [...map1].sort((a,b) => a[1]-b[1])
    let sorted2 = [...map2].sort((a,b) => a[1]-b[1])

    for(let ch of map1.keys()){
        if(!map2.has(ch)) return false;
    }

    for(let i=0; i<sorted1.length; i++){
        if(sorted1[i][1] !== sorted2[i][1]){
            return false;
        }
    }

    return true;
};