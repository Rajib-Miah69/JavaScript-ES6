/**
 * =========Arrow Function Syntax==============
 * 
 * const add = (a, b) => {
   return a + b;
   };

 * const → Declares a constant variable.
   add → Variable name that stores the function.
   = → Assigns the function to the variable.
   (a, b) → Parameters.
   => → Arrow function operator.
   { } → Function body.
   return a + b; → Returns the sum.
 * 

   for empty or multiple parameter => first braket is required.
   for single parameter => first braket is optional.

   ==================this==================
   Normal Function e this er value ache.
   But Arrow Function e this er kono value nai.
 */

// Implicit Return
// single line statement hole return likha lagena.
//for single parameter => first braket is optional.
const sayGreet = name => `Hello ${name}, Good Morning.`

console.log(sayGreet('Rajib'))

//for empty or multiple parameter => first braket is required.
const sumMultiplyWithThree = (a, b) => {
    let sum = a + b;
    let multi = sum * 3;
    return `Sum of a + b is: ${sum}.And Multiply of sum * 3 is: ${multi}`;
}
console.log(sumMultiplyWithThree(3, 5))

//this
//Normal Function
const person = {
  name: "Alice",
  greet: function () {
    console.log(this.name);
  }
};

person.greet();

//Arrow function
const person1 = {
  name: "Alice",
  greet: () => {
    console.log(this.name);
  }
};

person1.greet();
