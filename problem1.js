

function Problem1(A, B, S) {
    if(S[A] !== "-"){
        return "No";
    }
    for( let i = 0; i<= S.lenght; i++ ) {
        if (i === A){
            continue
        }
        if(S[i] < "0" || S[i] > 9){
            return "No";
        }
    }
    return "Yes";
}

console.log(Problem1(3, 3, "269-665")); 
console.log(Problem1(1, 1, "12-"));     
console.log(Problem1(1, 2, "7444"));    




