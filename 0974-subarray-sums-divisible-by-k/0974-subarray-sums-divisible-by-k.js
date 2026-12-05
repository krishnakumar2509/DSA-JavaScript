/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraysDivByK = function(nums, k) {
    let count = new Array(k).fill(0);
    let result = 0;
    let sum = 0;
    count[0] = 1;
    for(const no of nums){
        sum+=no;
        const rem = ((sum%k)+k)%k;
        result+=count[rem];
        count[rem]++;
    }
    return result;
};

