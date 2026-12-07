// Programming Exercises:

/* Task - 1: Number is even or odd

let number = window.prompt('Enter a number: ');
if(number % 2 == 0){
    document.getElementById('title').textContent = number + ' is even';
} else {
    document.getElementById('title').textContent = number + ' is odd';
}

*/

/* Task - 2: Find the largest number among three numbers

let num1 = window.prompt('Enter first number: ');
let num2 = window.prompt('Enter second number: ');
let num3 = window.prompt('Enter third number: ');   

if(num1 > num2 && num1 > num3){
    document.getElementById('title').textContent = num1 + ' is the largest number';
} else if(num2 > num1 && num2 > num3){
    document.getElementById('title').textContent = num2 + ' is the largest number';
} else {
    document.getElementById('title').textContent = num3 + ' is the largest number';
}
*/

/* Task - 3: Factorial of a number

let number = window.prompt('Enter a number: ');

let factorial = 1;
for(let i=1; i<=number; i++){
    factorial *= i;
}

document.getElementById('title').textContent = 'Factorial of ' + number + ' is ' + factorial;
*/

/* Task - 4: Fibonacci series up to n terms

let n = window.prompt('Enter the number of terms: ');
let first = 0, second = 1, next;

document.getElementById('title').textContent = 'Fibonacci Series: ';
for(let i=0; i<n; i++){
    document.getElementById('title').textContent += first + ' ';    
    next = first + second;
    first = second;
    second = next;
}
*/

/* Task - 5: Check if a number is prime

let number = window.prompt('Enter a number: ');
let isPrime = true; 

if(number <= 1){
    isPrime = false;
} else {
    for(let i=2; i<=Math.sqrt(number); i++){
        if(number % i == 0){
            isPrime = false;
            break;
        }   
    }
}

if(isPrime){
    document.getElementById('title').textContent = number + ' is a prime number';
} else {
    document.getElementById('title').textContent = number + ' is not a prime number';
}
*/

/* Task - 6: Reverse a String

let username = window.prompt("Enter your name: ");
let reversed = "";

for(let i=username.length-1;i>=0;i--){
    reversed += username.charAt(i);
}

document.getElementById('title').textContent = 'Reversed String:' + reversed;

// Alternate:
document.getElementById('title').textContent = 'Reversed String:' + username.split("").reverse().join("");
*/

/* Task - 7: Count Vowels in String

let username = window.prompt("Enter your name: ").toLowerCase();
let count = 0;

let vowels = 'aeiou';
for(let i=0;i<username.length;i++){
    for(let j=0;j<vowels.length;j++){
        if(username.charAt(i).includes(vowels.charAt(j))){
            count++;
        }
    }
}

console.log(count);
*/

/* Task - 8: Find the largest and smallest numbers in an array

let n = Number(window.prompt("Enter no of inputs: "));
let numberArray = [];

let maximum = -Infinity;
let minimum = Infinity;

for(let i = 0;i < n;i++){
    let num = Number(window.prompt(`Enter Number ${i+1}: `))
    numberArray.push(num);

    if(num > maximum){
        maximum = num;
    } 

    if(num < minimum){
        minimum = num;
    }
}

console.log(numberArray);
console.log('Maximum: ' + maximum);
console.log('Minimum: ' + minimum);
*/

/* Task - 9: Remove duplicate values from an array

let n = Number(window.prompt("Enter no of inputs: "));
let numberArray = [];

for(let i = 0;i < n;i++){
    let num = Number(window.prompt(`Enter Number ${i+1}: `))
    numberArray.push(num);
}

let uniqueArray = [];
let uniqueCount = 0;
for(let i=0;i<n;i++){
    let isDuplicate = false;

    for(let j=0;j<uniqueCount;j++){
        if(numberArray[i] === uniqueArray[j]){
            isDuplicate = true;
            break;
        }
    }

    if(!isDuplicate){
        uniqueArray[i] = numberArray[i];
        uniqueCount++;
    }
}

console.log(numberArray);
console.log(uniqueArray);
*/

/* Task - 10: Find the sum of all numbers in an array

let n = Number(window.prompt("Enter no of inputs: "));
let numberArray = [];

let sum = 0;
for(let i = 0;i < n;i++){
    let num = Number(window.prompt(`Enter Number ${i+1}: `))
    numberArray.push(num);

    sum += num;
}

console.log(sum);
*/


