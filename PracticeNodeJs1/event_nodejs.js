// Events in Backend is known as Event-driven programming. Node.js is an event-driven framework. It means that the flow of the program is determined by events such as user actions (clicks, key presses), sensor outputs, or messages from other programs/threads.

// In Node.js, events are handled using the EventEmitter class, which is part of the 'events' module. The EventEmitter class allows you to create and manage custom events in your application. You can emit events and listen for them using event listeners.

// Example of event-driven programming in Node.js
const EventEmitter = require('events');
const fs = require('fs');
const myEmitter = new EventEmitter();

// Register an event listener for the 'greet' event
myEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
});

// Emit the 'greet' event with a name
myEmitter.emit('greet', 'Alice');

// In this example, we create an instance of the EventEmitter class and register an event listener for the 'greet' event. When we emit the 'greet' event with a name, the registered listener is called, and it logs a greeting message to the console.

// Events in Frontend are typically associated with user interactions, such as clicking a button or submitting a form. In contrast, events in the backend are often related to server-side operations, such as handling incoming requests, processing data, or responding to database changes.
// file opening,file closing, file reading, file writing, and network requests are examples of events that can occur in the backend. These events can trigger specific actions or functions to be executed in response to the event, allowing for a more dynamic and responsive application.

const readStream = fs.createReadStream('intro.txt');
// Built-in events in Node.js include 'open', 'data', 'end', and 'error' events for streams. These events allow you to handle file reading operations asynchronously and efficiently. 
// listen for the 'data' event to read chunks of data from the stream
readStream.on('open', (chunk) => {
    console.log('File is open and ready to be read.');
});

readStream.on('data', (chunk) => {
    console.log(`Received ${chunk.length} bytes of data.`);
});

readStream.on('end', () => {
    console.log('No more data to read.');
});

readStream.on('error', (err) => {
    console.error('Error reading file:', err);
});


// Custom Event Listener:-
const myCustomEmitter = new EventEmitter();

// Register a custom event listener for the 'customEvent'
myCustomEmitter.on('customEvent', (message) => {
    console.log(`Custom event triggered: ${message}`);
});

// Emit the 'customEvent' with a message
myCustomEmitter.emit('customEvent', 'This is a custom event!');