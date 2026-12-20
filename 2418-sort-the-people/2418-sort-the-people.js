/**
 * @param {string[]} names
 * @param {number[]} heights
 * @return {string[]}
 */
var sortPeople = function(names, heights) {
    let map = new Map();
    for(let i=0; i<names.length; i++){
        map.set(heights[i],names[i]);
    }
    const sorted = [...heights].sort((a,b)=> b-a);
    let result = []
    for(let i=0; i<sorted.length; i++){
        result.push(map.get(sorted[i]))
    }
    return result;
};