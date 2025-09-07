const accountId = 12345;
let accountemail = "ankir@gmail.com";
var accountpassword = "12344";
accountcity='aligarh';
let accountstate;

// accountId = 123456; // Reassigning
//? what is scope  -> { .....} 
console.log(accountId);
console.table([accountId, accountemail, accountpassword, accountcity, accountstate]);                                                                                                                                                                                                                                                                                     

/*  prefer not to use var because of issue in block scope and functional scope, use let and const instead .
const is used for constants, let is used for variables that can change.
let is block scoped, var is function scoped.
 */