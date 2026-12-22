var findNumbers = function(nums) {
    let count = 0;
    for(let i=0; i<nums.length; i++){
        let num = nums[i];
        let len = 0;

        while(num >0){
            len++;
            num= Math.floor(num/10);
        }
        if(len%2 === 0){
            count++;
        }
    }
    return count;
};