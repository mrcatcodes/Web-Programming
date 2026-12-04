const express = require('express');
const app = express.Router();

app.post('/', (request, response)=>{
    response.setHeader("content-Type", "application/json");
    if(request.body.UserName == "mahesh" &&
            request.body.Password =="mahesh@123")
            {
                response.send("token");
            }
            else
            {
                response.send("Invalid credentials!")
            }
})


module.exports = app;
