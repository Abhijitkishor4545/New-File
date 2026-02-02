let num = [1, 2, 3, 4, 5];
console.log(num.indexOf(5));
console.log(num.indexOf(1));


let array1 = [1, 2, 3, 4, 5];
let array2 = [6, 7, 8, 9, 10];

let result = array1.concat(array2);

console.log(result);

var Name = "Abhijit";
var sirname = "Deshmukh";

let fullname = Name.concat(sirname);
console.log(fullname);

/* Reverse*/

let arr = [1, 2, 3, 4, 5];
arr.reverse();
console.log(arr);

let arr2 = [5, 6, 2, 7, 3, 1, 4];
arr2.sort();
console.log(arr2);

/* Shallow Copy*/

let a = [1, 2, [3]];
let b = [...a];
b[2][0] = 100;
console.log(a);


