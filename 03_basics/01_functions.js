function saymyname(){
    console.log("a");
    console.log("b");
    console.log("c");
    console.log("d");
    console.log("e");

}
//saymyname(); // Calling the function to execute its code

// function add(a, b){// parameter in add fuvnction
//    console.log(a+b);// Function to add two numbers
// }

function add(a, b){// parameter in add fuvnction
   return (a+b);// Function to add two numbers
}


//add(5, 10); // Calling the add function with arguments 5 and 10
const result= add(20,30);
//console.log(result); // 

function login(username){
    if (!username) {
        return "Username is required";
    }
    return `Welcome ${username}`;
}
//console.log(login("Ankit")); // Calling the login function with the username "Ankit"
//console.log(login()); // Calling the login function without a username
function calculateCartPrice(val1,val2,...num1){//...num1 is a rest operatior 
    return num1
}
//console.log(calculateCartPrice(100, 200, 300));

const user={
    username: "Ankit",
    age: 30
}
function handleObject(anyobject){
    console.log(`username is ${anyobject.username} and price is ${anyobject.age}`);
}
//handleObject(user); // Calling the function with an object as an argument

const mynewArray=[1,2,3,4,5];
function handleArray(anyarray){
    console.log(`The first element is ${anyarray[0]} and the second element is ${anyarray[1]}`);
}
handleArray(mynewArray); // Calling the function with an array as an argument