const myObject ={
    js: 'javascript',
    cpp: 'c++',
    rb:'ruby',
    swift: 'swift by apple'
}
//for in loop 
for (const key in myObject) {
    console.log(key);// 
    console.log(myObject[key]);
}

// kya humm iss loop se array ke andar print kar sakte hai ?
//forof sidhe value le leta hai  hai but forin esa nhi kar rha hai simple array iteration main 

const programming =["js", "rb", "py", "java", "cpp"]
for (const key in programming) {
   console.log(key);
   console.log(programming[key]);
}
// cant ise for in loop on map because they are not iterable 

// symrray 
/*object ke liye for in array ke liye for of   */