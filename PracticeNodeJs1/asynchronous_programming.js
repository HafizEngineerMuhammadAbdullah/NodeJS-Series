// NodeJs is a single-threaded, non-blocking, asynchronous programming language. It uses an event-driven architecture that allows it to handle multiple requests simultaneously without waiting for any single operation to complete. This makes it highly efficient for I/O-bound tasks, such as reading files, making network requests, or interacting with databases.

// In NodeJs, asynchronous programming is achieved through callbacks, promises, and async/await syntax. Callbacks are functions that are passed as arguments to other functions and are executed once the operation is complete. Promises provide a more structured way to handle asynchronous operations, allowing for chaining and error handling. The async/await syntax simplifies the process of working with promises, making asynchronous code look more like synchronous code.

// Overall, NodeJs's asynchronous programming model allows developers to build scalable and high-performance applications that can handle a large number of concurrent connections without blocking the event loop.

// Example of asynchronous programming in NodeJs
// Execute Synchronously
console.log("A");
console.log("B");
console.log("C");


setTimeout(() => {
    console.log("D");
}, 2000);

console.log("E");
console.log("F");


// Disadvantages of Asynchronous Programming in NodeJs
// 1. Callback Hell: When multiple asynchronous operations are nested within each other, it can lead to complex and hard-to-read code, known as "callback hell."

// 2. Error Handling: Handling errors in asynchronous code can be more challenging compared to synchronous code, especially when using callbacks.

// 3. Debugging: Debugging asynchronous code can be more difficult due to the non-linear execution flow and the use of callbacks or promises.

// 4. Learning Curve: Asynchronous programming concepts may be harder for beginners to grasp compared to synchronous programming.

let firstName = "John";
let lastName = "Doe";

setTimeout(() => {
    console.log(`Hello, ${firstName} ${lastName}`);
}, 1000);

console.log("This message is displayed before the greeting.");


// A Promise in JavaScript/Node.js is a special object that represents the result of an asynchronous operation.

// Think of it like this:
// - You ask Node.js to do something like read a file, fetch data, or wait 2 seconds.
// - Instead of stopping the program, Node.js starts the work in the background.
// - A Promise tells you: “I will finish later, and then I will either succeed or fail.”

// States of a Promise:
// - Pending: still running
// - Fulfilled: operation succeeded
// - Rejected: operation failed

// Basic example:
// ```javascript
// const myPromise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     const success = true;

//     if (success) {
//       resolve("Task completed successfully");
//     } else {
//       reject("Something went wrong");
//     }
//   }, 2000);
// });

// myPromise
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   });
// ```

// Why Promises are useful:
// - Avoid callback hell
// - Cleaner code
// - Better error handling
// - Easy chaining with .then() and .catch()

// In short:
// A Promise is a way to handle async work more neatly and predictably in JavaScript/Node.js.

// If you want, I can also explain:
// - Promise vs callback
// - Promise vs async/await
// - Real Node.js examples using promises


// ## Promise vs. callback

// Both let your program continue while an asynchronous operation is pending. The difference is how you receive its result.

// A **callback** is a function passed to an operation and called when it finishes. Node.js commonly uses an error-first convention: the callback receives an error first, then the result.

// ```js
// const fs = require("node:fs");

// fs.readFile("file.txt", "utf8", (error, text) => {
//   if (error) {
//     console.error(error);
//     return;
//   }

//   console.log(text);
// });
// ```

// A **Promise** represents the operation’s eventual result. You handle success with `.then()` and errors with `.catch()`:

// ```js
// const fs = require("node:fs/promises");

// fs.readFile("file.txt", "utf8")
//   .then((text) => console.log(text))
//   .catch((error) => console.error(error));
// ```

// Promises make it easier to chain multiple operations without deeply nested callbacks.

// ## Promise vs. async/await

// `async`/`await` is syntax for working with Promises. An `async` function always returns a Promise, and `await` waits for a Promise to settle inside that function.

// ```js
// const fs = require("node:fs/promises");

// async function showFile() {
//   try {
//     const text = await fs.readFile("file.txt", "utf8");
//     console.log(text);
//   } catch (error) {
//     console.error(error);
//   }
// }

// showFile();
// ```

// This does **not** block the whole Node.js program while the file is being read; it pauses `showFile` until the Promise settles.

// **In short:** callbacks are functions called on completion; Promises represent a future result; `async`/`await` is a readable way to use Promises.

const myFirstName = "John";
const myLastName = "";

const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        if (myLastName) {
            resolve(`Hello, ${myFirstName} ${myLastName}`);
        } else {
            reject("Error: Last name is missing!");
        }
    }, 2000);
});

myPromise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    }); 


// In this example, we create a Promise that simulates an asynchronous operation. After a delay of 2 seconds, it checks if the last name is provided. If it is, the Promise is resolved with a greeting message; otherwise, it is rejected with an error message. The `.then()` method handles the successful resolution, while the `.catch()` method handles any errors that occur during the operation.


const myAsyncFunction = async () => {
    try {
        const result = await myPromise;
        console.log(result);
    } catch (error) {
        console.log(error);
    }
};

myAsyncFunction();