/**
 * ===============Destructuring==================
 * Kono Object or Array theke value gulo ke niye asha.
 * 
 * 
 *   ------------Syntax for array------------
 *     const/let [var1, var2,,,var5] = numbers (skipping var3 & var4)
 * array e position maintain kora lage.
 * 
 * 
 *   ------------Syntax for Object------------
 *     const/let {var1, var2,,,var5} = numbers (skipping var3 & var4)
 * object e position maintain kora lagena.
 */

//Destructuring for Array
const numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
const [zero, , , four, , seven, ,] = numbers
console.log(zero, four, seven);

//Destructuring for Object
const students = {
    name: 'Rajib',
    roll: 69,
    age: 28,
}
const { name, age } = students
console.log(name, age);

// Overwrite or Modify an object
const employee = {
    employeeName: 'Rajib',
    employeePosition: 'Web Developer',
    employeeAge: 28,
    employeeRoll: 69,
}
const { employeeName, employeePosition, employeeRoll: employeeId } = employee //overwrite
console.log(employeeName, employeePosition, employeeId);

// For Nested object
const marksWithStudentsDetails = {
    studentsName: 'Rajib',
    studentsId: 69,
    studentsClass: 10,
    marks: {
        physics: 90,
        chemistry: 95,
        biology: 92,
    }
}
const {studentsName, studentsId, marks: { physics, biology}} = marksWithStudentsDetails
console.log(studentsName, studentsId);
console.log(studentsName, physics, biology);