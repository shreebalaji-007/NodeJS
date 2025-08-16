const fs = require('fs');
// write File (Asynchronous)
fs.writeFile('Asynchronous.txt', 'Hello, World!', (err) => {
  if (err) throw err;
  console.log('File written successfully1!');
  fs.readFile('Asynchronous.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log('File content:', data);
  });
});
console.log('File written successfully2!');
console.log('This message is logged before the file write operation completes.');

// read File (Asynchronous)
// fs.readFile('Asynchronous.txt', 'utf8', (err, data) => {
//   if (err) throw err;
//   console.log('File content:', data);
// }   );
// console.log('This message is logged before the file read operation completes.');
// console.log('File content:', data);
// console.log('This message is logged after the file read operation completes.');