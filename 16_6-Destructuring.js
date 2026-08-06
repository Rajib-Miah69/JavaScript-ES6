/**
 * ===============Destructuring==================
 * Kono Object or Array theke value gulo ke niye asha.
 * object e position maintain kora lagena.
 * array e position maintain kora lage.
 * 
 *   ------------Syntax for array------------
 *     const/let [var1, var2,,,var5] = numbers (skipping var3 & var4)
 */

//Destructuring for Array
const numbers = [10,20,30,40,50,60,70,80,90,100]
const [zero,,,four,,seven,,] = numbers
console.log(zero,four,seven);

//Destructuring for Object
const students = {
    name : 'Rajib',
    roll : 69,
    age : 28,
}
const {name, age} = students
console.log(name,age);