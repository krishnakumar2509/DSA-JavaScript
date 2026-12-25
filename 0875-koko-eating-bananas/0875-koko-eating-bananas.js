/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
var minEatingSpeed = function(piles, h) {
    let low = 1;
    let high = Math.max(...piles);

    const hoursCheck = (k)=>{
        let hours = 0;
        for(const pile of piles){
            hours+=Math.ceil(pile/k)
        }
        return hours;
    }

    while(low < high){
        const mid = Math.floor((low + high)/2);
        if(hoursCheck(mid) <= h ){
            high = mid;
        }
        else{
            low = mid+1;
        }
    }
    return low;
};