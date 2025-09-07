// The constructor must be "Promise" with a capital P
// const promiseOne = new Promise(function(resolve, reject) {
//     // An async task like a DB call, cryptography, or network request
//     setTimeout(function() {
//         console.log("Async task is complete");
//         resolve(); // Connects this promise to .then()
//     }, 1000);
// });

// promiseOne.then(function() {
//     console.log("Promise consumed");
// });

// Second promise, also with a capital "P"
/* new Promise(function(resolve, reject) {
    setTimeout(function() {
        console.log("Async task 2");
        resolve();
    }, 1000);
}).then(function() {
    console.log("Async 2 resolved");
});
 */
// new Promise(function(resolve, reject){
//     setTimeout(function(){
//         console.log("third asyn task completed !");
//         resolve();
//     },500);
// }).then(function(){
//     console.log("my name is laila !")
// })

const promisethree= new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve({username:"chai", email:"chai@code.com"})
    },1000)
})
promisethree.then(function(user){
    console.log(user);
})

const promisefour= new Promise(function(resolve,reject){
    setTimeout(function(){
        let error=false;
        if(!error){
            resolve({username:"ankit", password:"123"})// whenever resolve come to the code it will check for the then 
        }else{
            reject("ERROR: Something went wrong mother fucker!")//catch ko dekhta hai ye 
        }
    },1000)
})
promisefour.then((user)=>{ // then ke ander user name ka function hai vo darsha rha hai resolve ke content ko 
    console.log(user);// yha print hoga :-{ username: 'ankit', password: '123' }
    return user.username;//ankit return hoga yha se 
}).then((username)=>{
    console.log(username);// ankit 

}).catch(function(error){// ye error reject ko ka function hain jo bhi reject main likha hai yha pass hoga 
    console.log(error);
}).finally(()=>console.log("the promise is either resolve or rejected "))



const promisefive = new Promise (function(resolve,reject){
     setTimeout(function(){
        let error=true;
        if(!error){
            resolve({username:"ankit", password:"123"})// whenever resolve come to the code it will check for the then 
        }else{
            reject("ERROR: Something went wrong mother fucker!")
        }
    },1000)
})
async function consumePromiseiFve(){// ye diffrent method too do the same work as above ...
    try{
        const response= await promisefive
    console.log(response);// same call ho jayega resolve ke liye try wala
    }catch(error){
        console.log(error);// response to cathch part 
    }
}
consumePromiseiFve()



// async function getAllUser(){
//     try{
//         const response =await fetch("https://jsonplaceholder.typicode.com/users")// await time lh=gege fatch main
//     const data= await response.json()// time lege ga response main
//     console.log(data);
//     }catch(error){
//         console.log("E", error); 
//     }
// }
// getAllUser()

fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=> {
    return response.json()
})
.then((data)=> {
    console.log(data);
})
.catch((error)=> console.log(error))


                     