// const { calculate, message } =require("./module")

// console.log("Hiene ")

// console.log(message);
// calculate(1,2,"+")



const http=require('http')

// http.createServer((request,response)=>{
//     response.writeHead(200, {'Content-type':'text/plain'});
//     response.end('Welcome to Node Js Server');
// }).listen(5050);

http.createServer((request,response)=>{
    response.writeHead(200, {'Content-type':'text/plain'});
    // response.end('Welcome to Node Js Server');
 
    if(request.url==='/' && request.method==='GET'){
        response.statusCode=200
        response.end('Welcome to Node Js Server');
    }
    else if(request.url==='/about' && request.method==='GET'){
        response.statusCode=200
        response.end('This is about Us Page');
    }
     else if(request.url==='/contact' && request.method==='GET'){
        response.statusCode=200
        response.end('Contact at 1234567890');
    }
 
}).listen(5050)