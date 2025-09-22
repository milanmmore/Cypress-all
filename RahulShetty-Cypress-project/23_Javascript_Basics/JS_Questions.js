//JS_Questions
//Can a JavaScript object hold a function as a property? Explain with an example.

//Yes! Functions can be stored as properties in objects, known as methods.

const person = {
name: "Alice",
greet: function() {
console.log("Hello, " + this.name);
}
};
person.greet(); // Output: Hello, Alice


//What are anonymous functions in JavaScript? Define their syntax and implementation.
// Anonymous functions are functions without a name, often used as arguments.

setTimeout(function() {
console.log("This is an anonymous function");
}, 1000);

function sayHelloWorld() {
    console.log("Hello, I am the world")
}

const HelloMsg = sayHelloWorld()
console.log(HelloMsg)

const greet = function(name) {
    return "I am " + name
}
console.log(greet)

//What is the difference between var, const, and let? Explain with an example.
//What is difference between var , let and Const 
var x = 4;
let a = 3;
console.log(a);
let b = "test"
console.log(b);
let c = true;
console.log(c);
console.log(!c);

const flag=true;
if (!flag)
{
    x=5;
    console.log("conditions sartisfied" + x) 
}
else
{
    console.log(flag);
    console.log("condition not satisfied");
}

//disadvatages of var - Function-scoped instead of block-scoped:, This can lead to unintended variable access outside of expected scopes.
//                      If you try to access a var variable before its declaration, it will return undefined instead of throwing an error.
//                      Can be re-declared in the same scope, which may overwrite values unintentionally.
//                      If var is declared outside of a function, it becomes a global variable, leading to potential conflicts and unintended behaviors.


// Where are the push, pop, slice, shift, and unshift methods used when accessing array elements?
/*  push() – Add to end
    pop() – Remove from end
    shift() – Remove from start
    unshift() – Add to start
    slice() – Copy part of array*/

    let arr = [1, 2, 3];
arr.push(4); // [1, 2, 3, 4]
arr.pop(); // [1, 2, 3]
arr.shift(); // [2, 3]
arr.unshift(0); // [0, 2, 3]
arr.slice(1, 2); // [2]

//Is JavaScript Asynchronous? Prove with an example.
// Yes, JavaScript is asynchronous.

console.log("Start");
setTimeout(() => {
console.log("Async operation");
}, 1000);
console.log("End");

/*Output:
Start
End
Async operation*/

//What are callback functions in JavaScript?
//A callback is a function passed to another function to be executed later.

function greet(name, callback) {
console.log("Hi " + name);
callback();
}
greet("Alice", function() {
console.log("Callback executed");
});


//What are promises in JavaScript? Explain the difference between callback functions and promises with an example.
//A Promise represents a future value.
//Difference BETWEEN  Callback & promise:
// Callback - Nested functions, harder for readability, manual error handling
// Promise - chained .then() , easier to read , .catch() for centralized errors.

let promise = new Promise((resolve, reject) => {
setTimeout(() => resolve("Done!"), 1000);
});
promise.then(result => console.log(result));

//Create an inheritance relationship between a parent and child class. Invoke the parent constructor from the child class. Create main.js to call parent class methods from a child class object.


55:21 - From the above code, explain how the super and these keywords help achieve the solution.

01:00:05 - What is the difference between == and ===?

01:03:32 - What is the difference between null and undefined in JavaScript?

01:06:36 - A classic programming interview question that involves using array methods (filter, map, reduce), and JavaScript objects.


23:19 - Is JavaScript Asynchronous? Prove with an example.

27:53 - What are callback functions in JavaScript? */