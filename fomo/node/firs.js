console.log("hello");
const fs = require('fs');
fs.writeFile("outpute.text", "writing File", (err) => {
  if (err) console.log("Error occuurre");
  else console.log('File written successfully');
})