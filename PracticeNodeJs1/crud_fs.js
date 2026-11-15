const fs = require("fs");
const path = require("path");



const newFolder = path.join(__dirname, "Crud_operation");
const newFile = `${newFolder}/crud.txt`;
// create a file
fs.writeFileSync(newFile, "Hello World,Perform CRUD Operation!");

// read a file

fs.readFile(newFile, 'utf-8', (err, file) => {
    console.log(file.toString());
});


// update
fs.appendFile(newFile,'by using NodeJS', (err) => {
    if(!err){
        console.log("Your File is updated successfully!");
    }
});


fs.unlinkSync(newFile);


fs.renameSync(newFile,`${newFolder}/my_crud.txt` );