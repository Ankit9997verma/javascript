//primitive 
//7 types:- String ,Number, BigInt, Boolean, undefined, null, Symbol
const score= 100; // number
const name = "Ankit"; // string
const isLoggedIn = true; // boolean
const bigIntValue = 1234567890123456789012345678901234567890n; // BigInt
const notDefined = undefined; 
const emptyValue = null; // null
const id = Symbol('123')
const anotherId = Symbol('123')
//console.log(id === anotherId); // false, symbols are unique
// Reference types(non primitive):- array, object, function
const hero=["Ankit", "Verma"] // array
const user = { // object
  name: "Ankit",
  age: 30,
  isLoggedIn: true
};

// function
const myfunction= function(){
   // console.log("Hello World");
}
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
// stack(primitive ), heap (non primitive)
let myname= "Ankit"; // string is a primitive type, stored in stack 
let anotherfriend = myname; // myfriend is a copy of myname, stored in stack
anotherfriend= " Verma"; // reassigning myname, now it points to a new string in heap
console.log(myname); 
console.log(anotherfriend); // " Verma", myname is still "Ankit"

let user1={
    name: "rahul",
    age: 25
}
let user2 = user1; // user2 is a reference to user1, both point to the same object in heap
user2.name = "Ankit"; // changing the name in user2, also changes the name in user1
console.log(user1.name); // "Ankit", user1 is also changed
console.log(user2.name); // "Ankit", user2 is also changed