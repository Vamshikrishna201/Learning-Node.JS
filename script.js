//file 1

// const someValue = require("./math");
// console.log(someValue);
// console.log(someValue.sum(2,2));
// console.log(someValue.PI);
/*
OUTPUT:
------
{ sum: [Function: sum], mul: [Function: mul], g: 7.9, PI: 3.14 }
4
3.14

*/
//------------------------------------

//example 2 taking data from fruits directory

const info = require("../02_Fruits"); // remember index.extension is an ENTRY Point
console.log(info);
console.log(info[1]);
/*
OUTPUT:
------
[
  { name: 'apple', color: 'red' },
  { name: 'bannana', color: 'yellow' },
  { name: 'Mango', color: 'yellow' }
]
  { name: 'bannana', color: 'yellow' }
*/


