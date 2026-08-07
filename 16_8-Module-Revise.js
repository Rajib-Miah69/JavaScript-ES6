// Loop for array ==> for..of
// Loop for object ==> for..in
// Nested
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
// Dot Notation
console.log(marksWithStudentsDetails.studentsName, marksWithStudentsDetails.marks.chemistry);

//Braket Notation
const keys = 'marks'
console.log(marksWithStudentsDetails[keys]);

//===========Optional Chaining===============
//     Syntas
//    ?

//// Loop for Object ==> for..in

const employee = {
    employeeName: 'Rajib',
    employeePosition: 'Web Developer',
    employeeAge: 28,
    employeeRoll: 69,
}
const keys = Object.employee(keys)
for(let keys in employee){
    console.log(employee[keys]);
}
// for(let values in employee){
//     console.log(employee[values]);
// }
