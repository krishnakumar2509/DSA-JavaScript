/**
 * @param {number[]} flowerbed
 * @param {number} n
 * @return {boolean}
 */
var canPlaceFlowers = function(flowerbed, n) {
    let count = 0;
    for(let i=0; i<flowerbed.length;i++){
        let emptyLeft = (flowerbed[i-1] === 0) || i === 0;
         let emptyRight = (flowerbed[i+1] === 0) || flowerbed.length - 1 === i;
        if(flowerbed[i] === 0 && emptyLeft && emptyRight){
            flowerbed[i] = 1;
            count++;
            if(count >= n) return true;
        } 
      
        
    }
    return count>=n;
};