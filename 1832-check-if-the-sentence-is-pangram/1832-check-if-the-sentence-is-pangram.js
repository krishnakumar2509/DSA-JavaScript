/**
 * @param {string} sentence
 * @return {boolean}
 */
var checkIfPangram = function(sentence) {
    let alp = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'];
    let sen = sentence.split("")
    for(let i=0; i<alp.length; i++){
        if(!sen.includes(alp[i])){
            return false;
        }
    }
    return true
        
};