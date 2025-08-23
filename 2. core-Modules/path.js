const path = require('path');
const filepath ="user/shreebalaji/projects/demo/app.js"
console.log('BasePath:',path.basename(filepath)); // Returns the last portion of a path
console.log('Directive Name:',path.dirname(filepath)); // Returns the directory name of a path
console.log('Extension Name:',path.extname(filepath)); // Returns the extension of the path

// Join paths only for windows
console.log('Joined Path:',__dirname+'\\example.txt'); // Joins all given path segments together using the platform-specific separator as a delimiter


//this is used for both linux and windows
console.log('Joined Path:',path.join(__dirname,'demo','example.txt')); // Joins all given path segments together using the platform-specific separator as a delimiter