const express  = require('express');
const app = express.Router();

app.get("/", (request, response)=>{
    response.send("GET Admin received!")
})

app.post("/", (request, response)=>{
    response.send("POST Admin received!")
})

app.put("/", (request, response)=>{
    response.send("PUT Admin received!")
})

app.delete("/", (request, response)=>{
    response.send("DELETE Admin received!")
})

module.exports = app;