/* Introduction.

console.log('hello');
window.alert('hello');

document.getElementById('myh1').textContent = 'Hello World';
document.getElementById('myp').textContent = 'This is my first JavaScript code';

*/

/* Variables - A container that stores a value.

let x; //declaration
x = 5; //initialization

console.log(`The value of x is ${x}`);
console.log(`The type of x is ${typeof x}`);

x = 'jana';
console.log(`My name is ${x}`);
console.log(`The type of x is ${typeof x}`);

x = true;
console.log(`The value of x is ${x}`);
console.log(`The type of x is ${typeof x}`);

let fullName = "Janarthanan Mathesh";
let age = 21;
let isStudent = true;

document.getElementById('id1').textContent = `My name is ${fullName}`;
document.getElementById('id2').textContent = `I am ${age} years old`;
document.getElementById('id3').textContent = `Am I a student? ${isStudent}`;

*/

/* Arithmetic Operators - Symbols that perform arithmetic operations on numbers.

let a = 10;
let b = 5;  

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(a**b); // a raised to the power of b

console.log(a++);
console.log(++a);
console.log(a--);
console.log(--a);

// Operators Precedence - The order in which operators are evaluated in an expression.
// 1. Parentheses ()
// 2. Exponents (**)
// 3. Multiplication (*) and Division (/)
// 4. Addition (+) and Subtraction (-)

let result = 1 + 2 * 3 + 4 ** 2;
console.log(result); // 1 + 6 + 16 = 23

*/

/* Accept User Input - A way to get input from the user.

// 1. Easy Way - window.prompt() method
// 2. Professional Way - HTML TextBox and Button

let userName;
// username = window.prompt('What is your name?');
// console.log(`My name is ${userName}`);

document.getElementById('mybutton').onclick = function(){
    username = document.getElementById('mytext').value;
    // console.log(`My name is ${username}`);
    document.getElementById('myh1').textContent = `My name is ${username}`;
}
*/

/* Type Conversion - Converting a value from one data type to another (strings, numbers, booleans).

let age = window.prompt('What is your age?');
// age += 1;
// console.log(age); //21 + 1 = 211 (Window.prompt() method always returns a string value).

age = Number(age); //Converting string to number
age += 1;
console.log(age); //21 + 1 = 22 

let x = 'pizza';
let y = 'pizza';
let z = 'pizza';

x = Number(x); //Converting string to number
y = Boolean(y); //Converting string to boolean
z = String(z); //Converting string to string

console.log(x, typeof x);  //NaN number
console.log(y, typeof y);  //true boolean
console.log(z, typeof z);  //pizza string

*/

/* Constants (const) - a variable that cannot be reassigned a new value.

const pi = 3.14;
console.log(pi);

pi = 3.14159; //Uncaught TypeError: Assignment to constant variable.
console.log(pi); 

*/

/* Counter - A simple counter that can be increased, decreased, and reset.

let value = document.getElementById('myh1').textContent;
let reset = document.getElementById('reset');
reset.onclick =  function(){
    document.getElementById('myh1').textContent = 0;
}

let decrease = document.getElementById('decrease');
decrease.onclick = function(){
    value--;
    document.getElementById('myh1').textContent = value;
}   

let increase = document.getElementById('increase');
increase.onclick = function(){
    value++;
    document.getElementById('myh1').textContent = value;
}
*/

/* Math Object - A built-in object that has properties and methods for mathematical constants and functions.

let x = 5.7;
let y = 2;
let z = 65;

console.log(Math.round(x)); //round to nearest integer .5
console.log(Math.floor(x)); //round down to nearest integer
console.log(Math.ceil(x)); //round up to nearest integer
console.log(Math.abs(x)); //absolute value
console.log(Math.trunc(x)); //remove decimal part
console.log(Math.pow(x, y));
console.log(Math.sqrt(x));
console.log(Math.log(x));       
console.log(Math.log(Math.E));  // 1   (because e^1 = e)
console.log(Math.sign(x)); // 1 (positive number), -1 (negative number), 0 (zero)
console.log(Math.max(x, y, z));
console.log(Math.min(x, y, z));

*/

/* Random Number Generator - A built-in object that has properties and methods for generating random numbers.

let randomNumber = Math.random();  
// console.log(randomNumber); // 0.0 to 1.0 (not including 1.0)

// Method - 1 
// randomNumber = Math.floor(Math.random() * 10) + 1; // 1 to 10
// console.log(randomNumber);

// Method - 2
const min = 50;
const max = 100;

randomNumber = Math.floor(Math.random() * (max - min + 1)) + min; // 50 to 100
console.log(randomNumber);

*/

/* IF Statement - A conditional statement that executes a block of code if a specified condition is true.

let isStudent = true;
if(isStudent){
    console.log('You are a student');
} else{
    console.log('You are not a student');
}

let age = 20;
if(age >= 18){
    console.log('You are an adult');
} else if(age < 0){
    console.log('You are not born yet');
} else{
    console.log('You are a minor');
}

let myAge = 25;
let hasVoterID = false;
if(myAge >= 18){
    console.log('You are eligible to vote');
    if(hasVoterID){
        console.log('You can vote');
    } else{
        console.log('You cannot vote');
    } 
} else {
    console.log('You are not eligible to vote');
}

*/

/* Checked property (.checked) - property of the checkbox input element that returns a boolean value indicating whether the checkbox is checked or not. 

const myCheckbox = document.getElementById('myCheckBox');
const visaBtn = document.getElementById('visaBtn');
const masterBtn = document.getElementById('masterBtn');
const paypalBtn = document.getElementById('paypalBtn');
const mySubmit = document.getElementById('mySubmit');
const subResult = document.getElementById('subResult');
const paymentResult = document.getElementById('paymentResult');

mySubmit.onclick = function(){
    if(myCheckBox.checked){
        subResult.textContent = 'You are subscribed';
    } else {
        subResult.textContent = 'You are not subscribed';
    }

    if(visaBtn.checked){
        paymentResult.textContent = 'You have selected Visa';
    } else if(masterBtn.checked){
        paymentResult.textContent = 'You have selected Master';
    } else if(paypalBtn.checked){
        paymentResult.textContent = 'You have selected PayPal';
    } else {
        paymentResult.textContent = 'You have not selected any payment method';
    }
}

*/

/* Ternary Operator - A conditional operator that takes three operands: a condition, an expression to execute if the condition is true, and an expression to execute if the condition is false.

let age = 21;
let message = age >= 18 ? 'You are an adult' : 'You are a minor';
console.log(message);

let purchaseAmount = 125;
let discount = purchaseAmount > 100 ? 0.1 : 0;
console.log(`You have to pay a total of ${purchaseAmount - (purchaseAmount * discount)}`);

*/

/* Switch Statement - A conditional statement that executes a block of code based on the value of a variable.

let day = 3;
switch(day){
    case 1:
        console.log('Today is Monday');
        break;
    case 2:
        console.log('Today is Tuesday');
        break; 
    case 3:
        console.log('Today is Wednesday');
        break;
    case 4:
        console.log('Today is Thursday');
        break;
    case 5:
        console.log('Today is Friday');
        break;
    case 6:
        console.log('Today is Saturday');
        break;
    case 7:
        console.log('Today is Sunday');
        break;
    default:
        console.log('Invalid day');
}

let testScore = 92;
let letterGrade;
switch(true){
    case testScore >= 90:
        letterGrade = 'A';
        break;
    case testScore >= 80:
        letterGrade = 'B';
        break;
    case testScore >= 70:
        letterGrade = 'C';
        break;
    default:
        letterGrade = 'D';
}

*/

/* String Methods - Built-in methods that can be used to manipulate strings.

let userName = 'Janarthanan Mathesh';

// Return in Numbers:
console.log(userName.length); // Finding the length of a string
console.log(userName.charAt(0)); // Accessing a character at a specific index
console.log(userName.indexOf('a')); // Finding the index of a character
console.log(userName.lastIndexOf('a')); // Finding the last index of a character
console.log(userName.search('Mathesh')); // Searching for a substring in a string
console.log(userName.padStart(20, '*')); // Padding a string at the start
console.log(userName.padEnd(20, '*')); // Padding a string at the end

// Return in Strings:
console.log(userName.toUpperCase());  // Converting a string to uppercase
console.log(userName.toLowerCase()); // Converting a string to lowercase   
console.log(userName.trim()); // Removing whitespace from both ends of a string 
console.log(userName.repeat(3)); // Repeating a string multiple times
console.log(userName.replace('Mathesh', 'Jana')); // Replacing a substring with another substring
console.log(userName.replaceAll('a', 'A')); // Replacing all occurrences of a substring with another substring
console.log(userName.slice(0, 10)); // Extracting a substring from a string
console.log(userName.concat(' is my name')); // Concatenating strings

// Return in Array:
console.log(userName.split(' ')); // Splitting a string into an array of substrings

// Return in Boolean:
console.log(userName.includes('Mathesh')); // Checking if a string contains a substring
console.log(userName.startsWith('Jan')); // Checking if a string starts with a substring
console.log(userName.endsWith('esh')); // Checking if a string ends with a substring

*/

/* String Slicing - Extracting a portion of a string and returning it as a new string.

const userName = 'Janarthanan Mathesh';
// let firstName = userName.slice(0, 11); 
let firstName = userName.slice(0, userName.indexOf(' '));
// let lastName = userName.slice(12, 20);
let lastName = userName.slice(userName.indexOf(' ') + 1);

console.log(firstName); // Janarthanan
console.log(lastName); // Mathesh   

let firstchar = userName.slice(0, 1);
let lastchar = userName.slice(-1);

console.log(firstchar); // J
console.log(lastchar); // h 


const email = "janarthananmathesh01@gmail.com";
let userName = email.slice(0, email.indexOf('@'));
let domain = email.splice(email.indexOf('@') + 1);

console.log(userName);
console.log(domain);
*/

/* Method Chaining - Calling one method after another in one continuous line of code.

let username = window.prompt("Enter your username: ");

// No Method Chaining;
username = username.trim();

let letter = username.charAt(0);
letter = letter.toUpperCase();

let extraChar = username.slice(1);
extraChar = extraChar.toLowerCase();

username = letter + extraChar;
console.log(username);

// Method Chaining;

username = username.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLowerCase();
console.log(username);
*/

/* Logical operators - Used to combine and manipulate boolean values.

//And - Both Condition are true, Or - If one condition is true, Not - Opposite boolean
const temp = 20;

if(temp > 0 && temp <= 30){
    console.log("The Weather is Good");
} else {
    console.log("The Weather is Bad");    
}
*/

/* Strictly Equality:

// =   assignment operator
// ==  comparison operator (compare if values are equal)
// === strictly equality operator (compare value and datatype are equal)
// !=  inequality operator
// !== strict inequality operator

const pi = 3.14;
if(pi !== "3.14") {
    console.log("Not PI");
} else {
    console.log("PI");
}
*/

/* While Loops - Repeat some code WHILE some condition is true.

// let username = "";

// while(username === "" || username === NULL){
//     username = window.prompt('Enter Your Name: ');
// } 

// console.log(`Hello ${username}!`);

// Do While - Runs atleast once.
let username = "";

do {
    username = window.prompt('Enter Your Name: ');
} while(username === "" || username === null)

console.log(`Hello ${username}!`);
*/

/* For Loops - Repeat some code FOR given iterations.

let repeat = 3;
for(let i=0;i<repeat;i++){
    console.log("Hello Janarthanan!");
}

let number = 10;
for(let i=1;i<=10;i++){
    console.log(`${i} * ${number} = ${number*i}`);
}

let num = 10;
for(let i=0;i<num;i++){
    if(i%5==0){
        continue; //skips the iteration
    } else if(i%7==0){
        break;
    } else { //exits the iteration
        console.log(i);
    }
}

*/

/* Number Guess Game.

*/

/* Function - A section of reuseable code. Declare code once, use it whenever you want. Call the function to execute that code.

function happyBirthday(username, age){ //this is parameters are not neccessary. 
    console.log(`Happy birthday ${username}!!`);
    console.log(`You are ${age} years old.`);
}

let username = window.prompt("Enter your name: ");
let age = window.prompt("Enter your age: ");
happyBirthday(username, age);

function add(x, y){
    let result = x + y;
    return result;
}

let result = add(10, 20);
console.log(result);
*/

/* Variable Scope - Where a variable is recognized and accessible (local vs global).

// Local Scope:
// function1(); //1
// function2(); //2

// function function1() {
//     let x = 1;
//    // console.log(x);
// }

// function function2() {
//     let x = 2;
//     //console.log(x);
// }

// Global Scope:
let x = 1;
function1();
function2();
function1();

function function1() {
    console.log(x); 
}

function function2() {
    x = 3;
    console.log(x);
}
*/

/* Arrays - A variable like structure that can hold more than one value.

let fruits = ["apple", "orange", "banana"];
console.log(fruits);

// fruits[3] = "coconut";
fruits.push("coconut");

// for(let i=0;i<fruits.length;i++){
//     console.log(fruits[i]);
// }
// console.log(fruits);

// fruits.pop();
// console.log(fruits);

// fruits.unshift("mango");
// console.log(fruits);

// fruits.shift();
// console.log(fruits);

let numOfFruits = fruits.length;
console.log(numOfFruits);

let index = fruits.indexOf("apple");
console.log(index);

index = fruits.indexOf("mango");
console.log(index);

fruits.sort();
for(let fruit of fruits){
    console.log(fruit);
}

fruits.sort().reverse();
console.log(fruits);
*/

/* Map() - Accepts a call

const marks = [45, 50, 55, 60];

// Add 5 grace marks to every student
const updatedMarks = marks.map((mark) => mark + 5);

console.log(updatedMarks); // [45, 60, 75, 90]
console.log(marks);        // [40, 55, 70, 85] (Original is untouched)
*/

/* Filter()

const marks = [45, 50, 55, 60];

// Keep only passing marks (50 and above)
const passedMarks = marks.filter((mark) => mark >= 50);

console.log(passedMarks); // [50, 55, 60]
*/

/* Reduce()

const marks = [45, 50, 55, 60];

// 'total' is the accumulator (starts at 0), 'mark' is the current item
const totalMarks = marks.reduce((total, mark) => total + mark, 0);

console.log(totalMarks); // 210

*/








