const mysql = require('mysql');
const config = require('config');
const express = require('express');
const app =  express();
app.use(express.json());

const connectionDetails = config.get("connectionDetails");
const applicationPort = config.get("applicationPort");

app.get("/emps",(request, response)=>{
    response.setHeader("content-Type","application/json");

    let connection =  mysql.createConnection(connectionDetails)

    connection.query("select * from Emp",(error, result)=>{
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
})

app.post("/emps",(request, response)=>{

    console.log(request.body);
    response.setHeader("content-Type","application/json");

    let connection =  mysql.createConnection(connectionDetails)
   
    // let queryText = `insert into Emp(Name, Address) values('Jayesh', 'Pune')`;

     let queryText = `insert into Emp(Name, Address) values('${request.body.Name}', '${request.body.Address}')`;

     console.log(queryText);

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
})

app.put("/emps/:No",(request, response)=>{
    console.log(request.params.No)
    console.log(request.body);
    response.setHeader("content-Type","application/json");

    let connection =  mysql.createConnection(connectionDetails)
   
     let queryText = `update Emp set Name = '${request.body.Name}', Address= '${request.body.Address}' where No = ${request.params.No}`;

     console.log(queryText);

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
})

app.delete("/emps/:No",(request, response)=>{
    console.log(request.params.No)
    response.setHeader("content-Type","application/json");

    let connection =  mysql.createConnection(connectionDetails)
   
    let queryText = `delete from Emp where No = ${request.params.No}`;

     console.log(queryText);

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
})

app.listen(applicationPort, ()=>{console.log("server started ...")})