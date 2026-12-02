const fs = require('fs');
fs.writeFile("moazzi.txt","hello world",function(err){

if(err) console.error(err);
else console.log("yes");
}

)


