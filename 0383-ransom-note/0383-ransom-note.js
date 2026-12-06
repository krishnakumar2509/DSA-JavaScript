/**
 * @param {string} ransomNote
 * @param {string} magazine
 * @return {boolean}
 */
var canConstruct = function(ransomNote, magazine) {
    let mag = new Map();
    for(const no of magazine){
        mag.set(no,(mag.get(no)||0)+1);
    }
    for (const ch of ransomNote) {
        if (!(mag.get(ch) > 0)) return false;   // brackets make the intent clear
        mag.set(ch, mag.get(ch) - 1);
    }

    return true;
};