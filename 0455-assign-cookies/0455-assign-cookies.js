/**
 * @param {number[]} g
 * @param {number[]} s
 * @return {number}
 */
var findContentChildren = function(g, s) {
    let l=0;
    let r=0;
    if (s.length === 0) return 0;
    let sortedG = [...g].sort((a,b)=>a - b);
    let sortedS = [...s].sort((a,b)=>a - b);

    while(l<sortedG.length && r<sortedS.length){
        if(sortedS[r] >= sortedG[l]){
            l++;
        }
        r++;
    }

    return l;

};