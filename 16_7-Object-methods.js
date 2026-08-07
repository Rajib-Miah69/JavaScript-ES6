//=====Keys, Values, Delete, Seal, Freeze Methods=============

//========== Keys and Values Methods ==============
const students = {
    name: 'Rajib',
    roll: 69,
    age: 28,
}
const keys = Object.keys(students);  //[ 'name', 'roll', 'age' ] 
const values = Object.values(students); // [ 'Rajib', 69, 28 ]

console.log(keys, values);
console.log(keys.length); //3

//========== Entries Method ==============
const entries = Object.entries(students);

console.log(entries); //[ [ 'name', 'Rajib' ], [ 'roll', 69 ], [ 'age', 28 ] ](array of array)
for(let elements of entries){

    console.log(elements);
}

// =================Delete Method===============

delete students.age;
delete students.roll;

console.log(students) //{ name: 'Rajib' } Deleted age and roll

//=================Seal Method==================
/**
 * By using seal method we can update only.
 * we cannot delete or add new property in a seal methode.
 * 
 */
const carDetails = {
    canBrand: 'Audi',
    carEngine: 'Boxer',
    carDoors: 2,
}
Object.seal(carDetails)

carDetails.carDoors = 4; //{ carDoors: 4 } update
delete carDetails.canBrand; // cannot delete carBrand
carDetails.CarCamera = 'yes'; // cannot add carCamera

console.log(carDetails);


//=================Freeze Method==================
//Edit, delete, add nothing is allowed.
const employee = {
    employeeName: 'Rajib',
    employeePosition: 'Web Developer',
    employeeAge: 28,
    employeeRoll: 69,
}
Object.freeze(employee)

delete employee.employeeId

console.log(employee); //Nothing will be deleted. 