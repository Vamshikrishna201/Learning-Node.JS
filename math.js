//file 2
//file name_ math.js
// Topic- module.exports

/*
require() -> a built-in function to include external modules that exist in separate files

module.exports -> a special object
*/
const sum = (a,b) => a+b;
const mul = (a,b) => a*b;
const g = 7.9;
const PI = 3.14;

// it means, this file giving info to another file, i have 123. 
// module.exports = 123; 
// math.js exporting 123 value
// to use this value in another file we have to use ->
// a build-in function - required

let obj = {
    sum: sum,
    mul: mul,
    g: g,
    PI: PI
}
module.exports = obj; // now module exporting this whole obj