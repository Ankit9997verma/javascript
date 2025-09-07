//literal or contuctor;
//literal main sigleton nhi banta 

//constructor main sigleton banta hai

//object literal
//object.create({name: 'John', age: 30}); // creates an object with properties name and age
const mysum=Symbol("key1"); // creates a unique symbol
const jsuser={ 
    name:"ankit",
    "full name":"Ankit Verma",
    [mysum]:"key1",// using symbol as a key using []
    age: 30,
    isActive: true,
    email:"ankit9997verma@gmail.com",
    skills: ['html', 'css', 'js']
}
console.log(jsuser.email);
console.log(jsuser["email"]);
console.log(jsuser["full name"]); // Accessing property with space in the name
console.log(jsuser[mysum]);// Accessing property using a symbol
console.log(typeof jsuser[mysum]); // Accessing property using a symbol from another object

jsuser.email="ankitvermaji@gmail.com"; // Updating email property
//Object.freeze(jsuser); // Freezing the object to prevent further modifications
console.log(jsuser);

jsuser.greeting = function(){
    console.log("Hello, " + this.name);
} // Attempting to add a new property (will not work due to freeze)
// console.log(jsuser.greeting); // undefined, as the object is frozen and cannot be modified
console.log(jsuser.greeting());

jsuser.greetingtwo= function(){
    console.log(`hello ${this.name}`);
}
console.log(jsuser.greetingtwo());