let arr = [4, 1, 3, 10, 8];
let min = Math.min(...arr);
let max = Math.max(...arr);
let minIndex = arr.indexOf(min);
let maxIndex = arr.indexOf(max);
let temp = arr[minIndex];
arr[minIndex] = arr[maxIndex];
arr[maxIndex] = temp;
console.log(arr.join(" "));