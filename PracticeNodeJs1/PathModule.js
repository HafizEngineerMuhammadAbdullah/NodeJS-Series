const fs = require('fs');
const path = require('path');


const newFolder = path.join(__dirname, "Crud_operation");
console.log("Current Folder : ", __dirname)
console.log("Current File : ", __filename);
console.log("New Folder Path ", newFolder);

for (let i = 0; i < 5; i++) {
    fs.writeFileSync(`${newFolder}/file${i + 1}.txt`, `The Genious Person we have Student ${i + 1}`);
}



fs.readdir(newFolder, (err, files) => {
    console.log(files);
    files.forEach((file) => {
        console.log(file);
    })
});