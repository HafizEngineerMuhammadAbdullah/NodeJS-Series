// console.log(process);
// console.log(process.versions);
// return path
// 0 -> path of where is your nodejs is installed in hard drive
// 1 -> path of where is currently you are executing your code via node
const process = require('process');
const fs = require('fs');
console.log(process.argv);// argument vector
console.log(process.argv[2]);

const action = process.argv[2];
const fileName = process.argv[3];
const fileContent = process.argv[4];

if(action === 'create')
    fs.writeFileSync(`${fileName}`, `${fileContent}`);
else if(action === 'delete')
    fs.unlinkSync(fileName);
else
    console.log("Invalid Action!");




