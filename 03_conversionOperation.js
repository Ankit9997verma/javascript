let score = 33;
let scoreString = "33";
let newStirng="33.abc";
// sometime we don't know the type of variable, so we can use typeof to check it
//?console.log(typeof score ) ;
//?console.log(typeof (scoreString));

let valueInNumber = Number (scoreString); // converting string to number
// THIS IS GUARNATEE FIR THE ABOVE NUMBER IS THE NUMBER;
//?console.log(valueInNumber);
//?console.log(typeof(valueInNumber));


//?console.log(Number(newStirng)); // NaN, not a number, this is not a valid number
//?console.log(typeof((newStirng)));

// '33'=> 33
// '33.abc' => NaN, not a number
// true => 1 ; false => 0

let isLoggedIn= 1;
let booleanIsLoggedIn = Boolean(isLoggedIn); // converting number to boolean
//?console.log(booleanIsLoggedIn); // true

// 0 => false, 1 => true

let isLoggedInString = "";// empty string is falsy
let booleanIsLoggedInString = Boolean(isLoggedInString); // converting string to boolean

//?console.log(booleanIsLoggedInString); // false

// 0 => false, "" => false, "Ankit" => true
// undefined => false, null => false, NaN => false

let somenumber = 33;
let stringNUmber = String(somenumber); 
//console.log(stringNUmber); // "33"
//console.log(typeof(stringNUmber)); // "string"
// converting number to string

/*  OPERATION */
let value=3;
let negValue = -value; // negating the value
//console.log(negValue); // -3

// basic operation arthematics we are not discussing because ita a easy topic i.e +-/*% etc

//lets discuss a importsnt conceppt 

let str1= "Ankit";
let str2 = " Verma";
 let fullName = str1 + str2; // concatenation of strings
//console.log(fullName); // "Ankit Verma"

// complex situation 
//console.log("1" + 2); // "12", string concatenation
//console.log(1 + "2"); // "12", string concatenation
//console.log("1"+"2"); // "12", string concatenation
//console.log("1"+2+2); // "122", string concatenation
//console.log(1+2+"2"); // "32", addition first then string concatenation

//console.log(+true);// 1, true is converted to number
// console.log(+false); // 0, false is converted to number

// console.log(+"Ankit"); // NaN, string is not a valid number
// console.log(+"33"); // 33, string is converted to number

let gameScore = 100;
++gameScore; // incrementing the score by 1
//console.log(gameScore); // 101
// prefix increment, it will increment the value before using it
//postfix increment will increment the value after using it
