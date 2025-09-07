// Singleton object example
// const tinderUser = new Object(); 

// Non-singleton object
const tinderUser = {};
tinderUser.id = "12345";
tinderUser.name = "Ankit";

//   console.log(tinderUser);

const regularUser = {
    id: "12345",
    name: "Ankit",
    age: 30,
    email: "ankit@gmail.com",
    fullname: {
        userfullname: {
            firstname: "Ankit",
            lastname: "Verma"
        }
    }
};

//console.log(regularUser);
//console.log(regularUser.fullname.userfullname.firstname); // Access nested value
const obj1= {1: "one", 2: "two", 3: "three"} ;
const obj2= {4: "four", 5: "five", 6: "six"} ;
//const obj3= {obj1, obj2}; // This creates an object with obj1 and obj2 as properties
//const obj3= Object.assign({}, obj1, obj2); // Merging objects using Object.assign
//console.log(obj3);

const obj3 = {...obj1, ...obj2}; // Merging objects using spread operator
//console.log(obj3); // Output: {1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six"}

const users =[
    {id: 1, name: "Ankit", age: 30},
    {id: 2, name: "John", age: 25},
    {id: 3, name: "Jane", age: 28}
]
users[0].name;
console.log(users[0].name); // Accessing the name of the first user

console.log(tinderUser);
// Accessing properties of the tinderUser object
console.log(Object.keys(tinderUser)); // Output: ["id", "name"]
console.log(Object.values(tinderUser)); // Output: ["12345", "Ankit"]
console.log(Object.entries(tinderUser)); // Output: [["id", "12345"], ["name", "Ankit"]]

console.log(tinderUser.hasOwnProperty("id"));// Checking if the property "id" exists in tinderUser
// object ke uper discussion ho future main jakr api ka base bnege 

const course={
    coursename: "JavaScript",
    duration: "3 months",
    price : "$300",
    instructor: "John Doe"
   

};
//course.price;
const {coursename:cn}= course;// Destructuring assignment to extract coursename
//console.log(coursename); // Output: "JavaScript"
console.log(cn); // Output: "JavaScript" (using destructuring assignment)


//? what i API ?
// API (Application Programming Interface) is a set of rules and protocols that allows different software applications to communicate with each other.
//  It defines the methods and data formats that applications can use to request and exchange information. 
// APIs are commonly used to enable integration between different systems, allowing them to work together seamlessly.
// Example of an API response object
// build as json format ....(a object without name )
// {
//     "name": "Ankit",
//     "course": "JavaScript",
//     "price": "$300"
// }

/* also in the array format 
[
{},
{},
{}]
 */