// Problem 2----------------------------
function Problem2(n, a) {
    if(a.length !== n){
        return "integer number not compatible with length of the array"
    }
    for (let i = 0; i < a.length; i++){
        if(a[i] === 0){
        const arr = a.slice(0, i)
        arr.reverse()
        a.splice(0, i, ...arr)

        }
    }
    return a.join(" ");
}

console.log(Problem2(7, [1, 2, 0, 4, 0, 5, 6]))

