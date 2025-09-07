// let a= 10;
// const b= 20;
// var c=30;
// console.log(a, b, c); // Output: 10 20 30
//scope ke andar global varaible allow hai but block scope main allow nhi hai
if (true) {
    let a = 50; // Block-scoped variable
    const b = 60; // Block-scoped constant
   // var c = 70; // Function-scoped variable
    //console.log(a, b, c); // Output: 50 60 70
}
//console.log(a) //a is not defined here because it is block-scoped
//console.log(b) // b is not defined here because it is block-scoped
//console.log(c); // 70, var is function scoped and accessible here

function one (){
    const username = "Ankit"; // Function-scoped variable
    function two() {
        const website= "ankitverma.com"; // Function-scoped variable
        console.log(username);
    }
  //  console.log(website); // website is not defined here because it is function-scoped
    two(); // Calling the inner function to access the username
}
//one(); // Calling the outer function to execute its code

if(true){
    const username= "Ankit"
    if(username=="Ankit"){
        const website= "youtubr "
  //      console.log(username +website );
    }
    //console.log(website );
//console.log(username);
}
//console.log(username); // username is not defienrd as it is scopeed out 

//*************************************************something interseting  */

console.log(addone(5));// 6 
function addone(num){
    
    return num +1
}

//addtwo(5)// this cause an error becuase of function declaration  .annot access 'addtwo' before initialization
const addtwo = function (num){ //declaration of fuction hold by a variable .
    return num +2;
}
// addtwo(5)