// declaration of strnig 
const name ="Ankit"; // string
const repocount=50;
console.log(name + repocount);  // Ankit50, string is concatenated with number

console.log(`hello my name is ${name } and my repo count is ${repocount}`);

// another way to declsre s d=string 
const anothername = new String("verma ji ")

//  in console we can see that the vslue of sdtring is stored in the form of key-value pair ;

/* console.log(anothername)
VM513:1 String {'verma ji '}0: "v"1: "e"2: "r"3: "m"4: "a"5: " "6: "j"7: "i"8: " "length: 9[[Prototype

[[Prototype]]
: 
String
anchor
: 
ƒ anchor()
at
: 
ƒ at()
big
: 
ƒ big()
blink
: 
ƒ blink()
bold
: 
ƒ bold()
charAt
: 
ƒ charAt()
charCodeAt
: 
ƒ charCodeAt()
codePointAt
: 
ƒ codePointAt()
concat
: 
ƒ concat()
constructor
: 
ƒ String()
endsWith
: 
ƒ endsWith()
fixed
: 
ƒ fixed()
fontcolor
: 
ƒ fontcolor()
fontsize
: 
ƒ fontsize()
includes
: 
ƒ includes()
indexOf
: 
ƒ indexOf()
isWellFormed
: 
ƒ isWellFormed()
italics
: 
ƒ italics()
lastIndexOf
: 
ƒ lastIndexOf()
length
: 
0
link
: 
ƒ link()
localeCompare
: 
ƒ localeCompare()
match
: 
ƒ match()
matchAll
: 
ƒ matchAll()
normalize
: 
ƒ normalize()
padEnd
: 
ƒ padEnd()
padStart
: 
ƒ padStart()
repeat
: 
ƒ repeat()
replace
: 
ƒ replace()
replaceAll
: 
ƒ replaceAll()
search
: 
ƒ search()
slice
: 
ƒ slice()
small
: 
ƒ small()
split
: 
ƒ split()
startsWith
: 
ƒ startsWith()
strike
: 
ƒ strike()
sub
: 
ƒ sub()
substr
: 
ƒ substr()
substring
: 
ƒ substring()
sup
: 
ƒ sup()
toLocaleLowerCase
: 
ƒ toLocaleLowerCase()
toLocaleUpperCase
: 
ƒ toLocaleUpperCase()
toLowerCase
: 
ƒ toLowerCase()
toString
: 
ƒ toString()
toUpperCase
: 
ƒ toUpperCase()
toWellFormed
: 
ƒ toWellFormed()
trim
: 
ƒ trim()
trimEnd
: 
ƒ trimEnd()
trimLeft
: 
ƒ trimStart()
trimRight
: 
ƒ trimEnd()
trimStart
: 
ƒ trimStart()
valueOf
: 
ƒ valueOf()
Symbol(Symbol.iterator)
: 
ƒ [Symbol.iterator]()
[[Prototype]]
: 
Object]]: String[[PrimitiveValue]]: "verma ji "

 */

const gameName = new String("Call of Duty");
console.log(gameName[0]);
console.log(gameName.length); // 13
console.log(gameName.__proto__); // String.prototype
console.log(gameName.toUpperCase()); // CALL OF DUTY
const newGameName = gameName.substring(0, 4); // Call
console.log(newGameName); // Call
const anotherGameName = gameName.substring(-10,4); 
console.log(anotherGameName); // Call, negative index is treated as 0 
const anotherGameName1 = gameName.slice(-10,4);
console.log(anotherGameName1); //ll
const newstring= "    Ankit   ";
console.log(newstring.trim()); // "Ankit", removes leading and trailing spaces
const url= "https://www.youtube.com/watch%20v=12345";
console.log(url.replace("%20", "-")  ); // "https://www.youtube.com/watch v=12345", replaces %20 with space