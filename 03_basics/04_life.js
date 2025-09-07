//Immediartely Invoked Function Expression (IIFE)
// jese hi function likha turant hi call ho jata hai

// function chai (){
//     console.log("DB connection established");
// }
// chai(); ye thdoa time lega 
// (
// function chai (){
//     console.log("DB connection established");
// })();

// chai(); // This will throw an error because chai is not defined in the global scope
//? why use IIFE:- to avoid polluting the global scope and to create a private scope for variables and functions.so that we can use the same name of variable in different function without any error.

// (()=> {
//     console.log("DB connection established");
// })();

((name)=> {
    console.log(`DB connection established ${name}`);
})('ankit');// This will log "DB connection established" and pass "Ankit" as an argument, but it won't be used in the function