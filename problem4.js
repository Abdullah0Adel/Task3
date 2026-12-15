let arr = [1, 2, 3, 4, 5];
let result = [];
while (arr.length > 0) {
    result.push(arr.shift());

    if (arr.length > 0) {
        result.push(arr.pop());
    }
}
console.log(result.join(" "));