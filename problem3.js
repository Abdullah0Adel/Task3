let arr = [1, 3, 2, 3, 5, 0];
let count = 0;
for (let i = 0; i < arr.length; i++) {
    if (arr.includes(arr[i] + 1)) {
        count++;
    }
}
console.log(count);