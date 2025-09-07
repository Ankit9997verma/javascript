// OBJECT
const user={
    username:"ankit",
    price: 999, 
    welcome: function(){
        console.log(`${this.username} welcome to our website `);
        console.log(this);
    }

}
// user.welcome();//ankit welcome to our website 
// user.username="amar";
// user.welcome();//amar welcome to our website 

//console.log(this);//{} yha khali dikh rha hai 

// if the above code of line is wxecute in browser then there is will be the output and one of the best object  is window object
// console.log(window);//window object in browser 
// toh hota ye hai ki javascript jiss machine pe run hota hai vo brower main hota hai hai lekin time ke sath sath logo ne node , window objects bna liye kyuki jab bhi hummm is s lijne 
// ko browser par run karte hai toh window name ki machine pe run hota hai isliye ou[ut aa rha hai ] 


//******************************************************************8 */
//Fubction 
// function chai (){
//     let usename="ankit"
   //console.log(this.username);// this gives us undefined value .. ye contect object main kamm karta hai function main nhi 
//     console.log(this); // a lots of data within this keyword as output ..
// }
// chai();
// // output main bhut kuch aya hai kyuki 

// const chai = function (){
//     let username = "Ankit "
//     console.log(this.username);// undefined 
// }

// const chai =  ()=>{//=> arrow function
//     let username = "Ankit "
//     console.log(this.username);// undefined 
//     console.log(this); //{}
// }

// const addtwo=(num1, num2)=>{
//     return num1+num2;
// }
// console.log(addtwo(3,5));// Output: 8

// implicit return :- iske andar return likhne ki jarurat nhi hoti hai
//const addtwo= (num1, num2)=> num1+num2;
//? in short jab bhi {} use karte hai toh return likhna padta hai aur jab bhi {} use nhi karte hai toh return likhne ki jarurat nhi hoti hai
//console.log(addtwo(3,5)); // Output: 8

//? if i want to return object then 
const addtwo = (num1, num2) => ({ sum: num1 + num2 });
console.log(addtwo(6, 5)); // Output: { sum: 8 }