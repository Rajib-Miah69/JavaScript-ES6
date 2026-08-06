/**
 * Back Tick `....` & Dollar Sign $.
 * By Templet String we can write multiple line code easily.
 * To use Variable in Templet String we have to use ${variable_name}.
 * Can add Mathematical Expression , Conditional by using Templet String.
 * We can create Templets by using Templet String.
 * 
 */

let name = 'Jonny';
let price = 30;
let quantity = 10;
                           //Multi line code is written here.
let total = `Hi, The customer name was ${name}.  
            He bought ${quantity} packets of Chips.
            Per packet Chips price was ${price}.
            His total Bill Was ${price * quantity}.` //Mathematical Expression

console.log(total);

//Create Conditionals
function currentBillRecords(names, amount){
    let message = `Hi, ${names || "Guest"}. Your current Bill for this month is ${amount}.`

    return message;
}
console.log(currentBillRecords("Jack", 2000));
console.log(currentBillRecords("John", 3000));
console.log(currentBillRecords("Jackson", 4000));
console.log(currentBillRecords( undefined , 5000)); //Guest
console.log(currentBillRecords("", 6000));    // Guest