/**
 * @param {number[][]} points
 * @return {number}
 */
var maxWidthOfVerticalArea = function(points) {
    let maxWidth = 0;
    let x = new Array();
    for(let i=0; i<points.length; i++){
        x[i] = points[i][0];
    }
    x.sort((a,b) => a - b)
    for(let i = 1; i< x.length; i++){
        let curWidth = x[i] - x[i-1];
        maxWidth = Math.max(maxWidth,curWidth)
    }
    return maxWidth;

};