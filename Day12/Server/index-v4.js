const mysql = require('mysql');
const config = require('config');
const express = require('express');
const app =  express();
const cors = require('cors');

// app.use((request, response, next)=>{
//     response.setHeader("Access-Control-Allow-Origin", "*");
//     response.setHeader("Access-Control-Allow-Headers", "*");
//     response.setHeader("Access-Control-Allow-Methods", "*");
//     next();
// })
app.use(cors())
app.use(express.json());

const connectionDetails = config.get("connectionDetails");
const applicationPort = config.get("applicationPort");

const executeQuery = (queryText, request, response)=>
{
    response.setHeader("content-Type","application/json");   
    console.log(queryText);

    let connection =  mysql.createConnection(connectionDetails)
    connection.query(queryText,(error, result)=>{
        if(error==null)
        {
            console.log(result);
            response.send(result);
        }
        else
        {
            console.log(error);
            response.send({"message": "something wrong!"});
        }

        connection.end();
    })
}

app.get("/emps",(request, response)=>{
    let queryText = `select * from Emp`;
    executeQuery(queryText, request, response);
})


app.post("/emps",(request, response)=>{
    let queryText = `insert into Emp(Name, Address) values('${request.body.Name}', '${request.body.Address}')`;

    executeQuery(queryText, request, response);
})

app.put("/emps/:No",(request, response)=>{
     let queryText = `update Emp set Name = '${request.body.Name}', Address= '${request.body.Address}' where No = ${request.params.No}`;
    executeQuery(queryText, request, response);
})

app.delete("/emps/:No",(request, response)=>{
    let queryText = `delete from Emp where No = ${request.params.No}`;
    executeQuery(queryText, request, response);
})

app.get("/admin", (request, response)=>{
    response.send("GET Admin received!")
})

app.post("/admin", (request, response)=>{
    response.send("POST Admin received!")
})

app.put("/admin", (request, response)=>{
    response.send("PUT Admin received!")
})

app.delete("/admin", (request, response)=>{
    response.send("DELETE Admin received!")
})

app.listen(applicationPort, ()=>{console.log("server started ...")})