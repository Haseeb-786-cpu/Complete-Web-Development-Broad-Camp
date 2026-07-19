// synchronous and blosking
//  -line by line execution

// Asynchronous and non-blosking
//  -line by line execution not guaranted
//  -callback will fire

const fs = require("fs");
fs.readFile("dele.txt", "utf-8" , (err, data)=>{
    console.log(data);
});
console.log("This is a messege")