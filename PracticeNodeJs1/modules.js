// Non-global Core Module(Local Module)

const { error } = require("console");

// const fs = require("fs");
const myWriteFile = require("fs").writeFileSync;
// Global Core Module 
console.log("Hello World!");
console.log("NodeJS Core Modules!");



try {
    console.log(fs);
    fs.writeFileSync("core_module.txt", "This is my NodeJs Core Module tutorial");
} catch(err){
    error("An Error occured!")
}

myWriteFile("my_core_module.txt", "This is my NodeJs Core Module tutorial");


// External Module :=
// external packages use and install krtei hain then wo external module kehte like Express JS.
// use via npm

