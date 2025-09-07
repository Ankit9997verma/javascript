const marvel_heroes = ['thor', 'ironman', 'hulk', 'spiderman', 'captain america'];
const dc_heroes = ['superman', 'bat']
//marvel_heroes.push(dc_heroes); // Add DC heroes to the end of the Marvel heroes array
//console.log(marvel_heroes); // ['thor', 'ironman', 'hulk', 'spiderman', 'captain america', ['superman', 'bat']]

//const all_hero=marvel_heroes.concat(dc_heroes); // Concatenate DC heroes to the Marvel heroes array
//console.log(all_hero); // ['thor', 'ironman', 'hulk', 'spiderman', 'captain america', 'superman', 'bat']

//push vs concat 
//push return in same array but concat return new array
// const all_new_hero=[...marvel_heroes, ...dc_heroes]; // Spread operator to combine both arrays
// console.log(all_new_hero); // ['thor', 'ironman', 'hulk', 'spiderman', 'captain america', 'superman', 'bat']

const another_array = [1,2,3,[4,5,6],7,[6,7,[4,5]]];
const flat_array = another_array.flat(2); // Flatten the array to a depth of 2

console.assert.toArray(flat_array); // [1, 2, 3, 4, 5, 6, 7, 6, 7, 4, 5]
console.log(Array.isArray(flat_array)); // Check if flat_array is an array, returns true
console.log(Array.from({name: 'John'})); // Convert an object to an array, returns [{name: 'John'}]

let score1= 100;
let score2= 200;
let score3= 300;
console.log(Array.of(score1, score2, score3));// Create an array from individual scores, returns [100, 200, 300]