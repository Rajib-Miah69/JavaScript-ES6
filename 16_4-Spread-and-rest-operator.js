// let message ="Hi";
// console.log(message);
/**
 * ===================Spread===================
 * Spread means Choriye Deya.
 * 
 * Array er valu ke spread korar jonno spread use kora hoy.
 * Spread mostly use for coping an array object.
 * 
 * ---------------Syntax---------------------
 * 
 * use (...) before variables in console.log.
 * Example:- console.log(...name);
 * 
 * 
 * ======================Rest Operator=======================
 * rest operator function er parameter e use kora hoy.
 */
//Spread
let numbers = [10, 20, 30, 40, 50];

// console.log(numbers); //normal array
console.log(...numbers); //spread

//builtin function for finding max number
let maxNumber = Math.max(100, 300, 200, 1299, 499);
console.log(maxNumber);
//builtin function for finding max number
let minNumber = Math.min(100, 300, 200, 1299, 499);
console.log(minNumber);
//
let names = ['jack', 'jerry', 'jom', 'gopal', 'oggy']

console.log(...names)
//
let number = [10, 20, 30, 40, 50];

let maxNumbers = Math.max(number);
console.log(maxNumbers);  //error Output:- NaN

let maxNumberIs = Math.max(...number);
console.log(maxNumberIs);

let minNumberIs = Math.min(...number);
console.log(minNumberIs);

//Spread mostly use for coping an array object.
//Spread use na kore array te value update korle sobgulate update hobe 
let num1 = [10, 12, 14, 16, 18, 20]

let num2 = num1;
num1.push(22)
console.log(num1) // [10,12,14,16,18,20,22]
console.log(num2) // [10,12,14,16,18,20,22]

//By using the spread operator, only the value is 
// updated in the array that we want to update.

let num3 = [10, 14, 18, 22, 26, 30]

let num4 = [...num3, 34, 38]; // push values
num4.push(42)
console.log(num3) // [10,14,18,22,26,30]
console.log(num4) // [10,14,18,22,26,30,34]

// Spread for string value
let student = {
    name: 'Rajib',
    age: 28,
}
let Students = { ...student, id: 69 }
console.log(Students);
//----------------------------------------------------------
//-------------------------------------------------------------
//===============Rest Operator======================
function Numbers(a, b, c, ...restNumbers) {
    console.log(restNumbers, 'restNumbers');
    let sum = 0;
    for(let number of restNumbers){
        sum+=number;
    }
    return a + b + c + sum;

}
console.log(Numbers(10,20,30,40,50,60));