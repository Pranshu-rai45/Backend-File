const http = require('http');
const Server = http.createServer(function(req,res){
    res.end("hello world");
})
Server.listen(3000);