const express = require('express');
const app =  express();

app.get("/emps",(request, response)=>{
    response.send("GET request received for /emps, lets select");
})

app.post("/emps",(request, response)=>{
    response.send("POST request received for /emps, lets insert");
})

app.put("/emps",(request, response)=>{
    response.send("PUT request received for /emps, lets update");
})

app.delete("/emps",(request, response)=>{
    response.send("DELETE request received for /emps, lets delete");
})

app.listen(9999, ()=>{console.log("server started ...")})