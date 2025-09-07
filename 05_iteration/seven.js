const mynum=[1,2,3,4,5,6,7,8,9,20]
// const  newnum=mynum.map((num)=>num+10)
// console.log(newnum)

// const newnum=[];
// mynum.forEach((num) => {
//     const la =num+10
//     newnum.push(la)
// });
// console.log(newnum)

//Chaining :- when we using multiple methid in a function\
// ?in this method result from one function is pass from one to another in a chain ...

let newnum = mynum.map((num)=> num*10).map((num)=> num+1).filter((num)=> num>=50)
console.log(newnum)