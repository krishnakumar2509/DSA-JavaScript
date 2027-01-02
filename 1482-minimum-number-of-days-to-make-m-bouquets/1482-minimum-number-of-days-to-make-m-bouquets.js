/**
 * @param {number[]} bloomDay
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var minDays = function(bloomDay, m, k) {
    let low = Math.min(...bloomDay);
    let high = Math.max(...bloomDay);

    if(bloomDay.length < (m*k)) return -1;

    let helperFunction = (x)=>{
        let flowers = 0;
        let bouquets = 0;
        for(const no of bloomDay){
            if(no <= x){
                flowers++;
                if(flowers === k){
                    bouquets++;
                    flowers = 0;
                }
            }
            else{
                flowers = 0;
            }
            
        }
        return bouquets >= m;
    }

    while(low < high){
        let mid = Math.floor((low + high)/2);
        if(helperFunction(mid)){
            high = mid
        }
        else{
            low = mid+1;
        }
    }
    return low;
};