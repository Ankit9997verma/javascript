const score= 400;
//console.log(score); // 400
const balance= new Number(score); // converting number to object
//console.log(balance); // Number { 400 }

//console.log(balance.toString()); // "400", converting number object to string
//console.log(balance.toFixed(2)); // "400.00", formatting number to 2 decimal places
const othernumber= 123.456789;
//console.log(othernumber.toPrecision(5)); // "123.46", formatting number to 5 significant digits
const hundreds=1000000000;
//console.log(hundreds.toLocaleString()); // "1,000,000,000", formatting number with locale-specific separators
//console.log(balance.toLocaleString('en-IN')); // "4,00,000", formatting number for Indian locale
//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//? MATHS

//console.log(Math.PI); // 3.141592653589793, value of PI
//console.log(Math.abs(-10); // 10, absolute value
//console.log(Math.ceil(4.2)); // 5, rounds up to nearest integer
//console.log(Math.floor(4.8)); // 4, rounds down to nearest integer
//console.log(Math.round(4.5)); // 5, rounds to nearest integer
//console.log(Math.max(1, 2, 3)); // 3, maximum value
//console.log(Math.min(1, 2, 3)); // 1, minimum value
console.log((Math.random()*10) +1); // random number between 0 and 1
//console.log(Math.sqrt(16)); // 4, square 
const min=10;
const max=20;
console.log(Math.random() * (max - min+1) + min); // random number between 10 and 20
