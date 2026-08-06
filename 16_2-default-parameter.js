/**  Parameter er default ekta value set kora jay. 
 *   Noyto undefined error show korbe.
 *   Multiple parameter set kora jay.
 * 
 * */
// Before ES6 
// function person(name){
//     name = name || "Guest";

//     return "My name is " + name;
// }
// console.log(person()); //My name is Guest

// After ES6
function person(name = "Guest") {
    return "My name is " + name;
}
console.log(person());
console.log(person("Rajib"));

//Multiple Value
function student(name = "Sojib", id = 30) {
    return "Students name is " + name + ". His student id is " + id + ".";
}
console.log(student("Sojib,30"));
