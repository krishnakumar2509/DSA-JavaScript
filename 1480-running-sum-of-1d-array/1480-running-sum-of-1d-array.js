/**
 * @param {number[]} nums
 * @return {number[]}
 */
var runningSum = function(nums) {

    let sum = 0;
    let run = [];
    for(const no of nums){
        sum+=no;
        run.push(sum)
    }
    return run
};