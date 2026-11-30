/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
var relativeSortArray = function(arr1, arr2) {

    let map = new Map();
    let result = [];
    let i=0;
    for(const no of arr1){
        map.set(no,(map.get(no)||0)+1)
    }
    for(const no of arr2){
        const times = map.get(no);
            for(let i=0;i<times;i++){
                result.push(no)
            }
            map.delete(no);
        
    }
    const remaining = [...map.keys()].sort((a,b)=>a-b)
    for(const no of remaining){
        const times = map.get(no);
        for (let i = 0; i < times; i++) {
        result.push(no);
    }

    }
    return result;
};