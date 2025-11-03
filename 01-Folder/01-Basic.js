const fs = require('fs');
fs.writeFile("hey.txt","Hello its me a pranshu rai ",function(err){
    if(err) 
        console.log(err);
    else 
        console.log("done");
})
fs.appendFile("hey.txt","whats your name ",(err)=>{
if (err)
    console.log(err);
else 
    console.log("done");
})