/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
var relativeSortArray = function(arr1, arr2) {

    let map = new Map();
    let result = [];
    let i=0;
    for(let no of arr1){
        map.set(no,(map.get(no)||0)+1)
    }
    for(let no of arr2){
        if(map.has(no)){
            for(let i=0;i<map.get(no);i++){
                result.push(no)
            }
            map.delete(no);
        }
    }
    let remaining = [...map.keys()].sort((a,b)=>a-b)
    for(let no of remaining){
        for (let i = 0; i < map.get(no); i++) {
        result.push(no);
    }

    }
    return result;
};