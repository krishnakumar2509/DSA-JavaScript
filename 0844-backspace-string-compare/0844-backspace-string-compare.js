/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var backspaceCompare = function(s, t) {
    let build = (str)=>{
        let stack = [];
        for(const ch of str){
            if(ch === "#"){
                stack.pop();
            }else{
                stack.push(ch);
            }
        }
        return stack.join("");
    }
    return build(s) === build(t);

};