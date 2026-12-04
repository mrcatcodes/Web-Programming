const express = require('express');
const app = express();

app.use((request, response, next)=>{
    response.write("Hi");
    //response.end();
    next();
})

app.use((request, response, next)=>{
    response.write("Bye");
    response.end();
})

app.listen(9999, ()=>{console.log("server started...")})