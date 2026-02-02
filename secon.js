function count(arr) {
    //let num = 10;
    let count = 0;
    for (let i = 0; i <= arr.length; i++) {
        if (arr[i] > 10) {
            count++;
        }
    }
    return count;

}
let arr = [10, 20, 30, 40];
result = count(arr);
console.log(result);