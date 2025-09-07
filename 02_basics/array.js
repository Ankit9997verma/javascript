const arr = [1, 2, 3, 4, 5];
const myhero =["sakti","krishna ","ram","hanuman"]
const arr2= new Array();
//console.log(arr); // [1, 2, 3, 4, 5]

//array methd 
arr.push(6); // Add 6 to the end of the array
//console.log(arr); // [1, 2, 3, 4, 5, 6]
arr.pop(); // Remove the last element (6)
//console.log(arr); // [1, 2, 3, 4, 5]
arr.unshift(0); // Add 0 to the beginning of the array
//console.log(arr); // [0, 1, 2, 3, 4, 5]
arr.shift(); // Remove the first element (0)
//console.log(arr); // [1, 2, 3, 4, 5]
//console.log(arr.includes(3)); // Check if 3 is in the array, returns true
//console.log(arr.indexOf(3)); // Get the index of 3, returns 2

const newArr = arr.join();
//console.log(newArr); // "1,2,3,4,5", converts array to string
console.log(arr.slice(1, 3)); // [2, 3], gets a sub-array from index 1 to 2
//console.log(arr.concat([6, 7])); // [1, 2, 3, 4, 5, 6, 7], concatenates another array
console.log("A",arr);
console.log(arr.splice(1, 3)); // [2, 3], removes 2 elements starting from index 1
console.log("B",arr); // [1, 4, 5], array after splice