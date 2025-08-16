const fs = require('fs');
// write File (synchronous)
// fs.writeFileSync('example.txt', 'Hello, World!');
// console.log('File written successfully!');


// read File (synchronous)
// const data = fs.readFileSync('example.txt');
// console.log('File content:', data.toString());

// read File (synchronous) with encoding
//alternate read method
const data = fs.readFileSync('example.txt',{encoding:"utf8"});
console.log('File content:', data);

