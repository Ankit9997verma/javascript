// if
// if(condition /* true */ ){
//     // do something
// }

// const isuserLoggedIn = true;
// if (isuserLoggedIn) {
//     console.log("User is logged in");
// }
/* 
const score =100;
if (score >= 90) {
    const power="A";// if we use var here, it will be accessible outside the if block
    console.log(`Your score is ${score} and your grade is ${power}`);
} */
  //  console.log(`Your score is ${score} and your grade is ${power}`);

  
// shorthand notation 

// const balance = 1000;
// if (balance > 0) console.log("You have a positive balance");
// else console.log("You have a negative balance");

// const balance = 1000;
// if( balance > 2000){
//     console.log("You have a positive balance");
// }else if (balance < 1000) {
//     console.log("You have a medium balance");
// }else{
//     console.log("You have a negative balance");
// } 


// const userLoggedIn = true
// const debitCard = true
// const loggedInFromGoogle = false
// const loggedInFromEmail = true

// if (userLoggedIn && debitCard && 2==3) {
//     console.log("Allow to buy course");
// }

// if (loggedInFromGoogle || loggedInFromEmail) {
//     console.log("User logged in");
// }

//Nullish Coalescing Operator (??): null undefined

let val1;
//val1=5 ?? 10// 5
//val1=null ?? 10 // 
//val1=undefined ?? 15 // 15
val1 = null ?? 10 ?? 20; // 10

console.log(val1);


// Terniary Operator

// condition ? true : false
const iceTeaPrice = 100;
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80");