const http = require('http');
const helper =  http.createServer((request, response)=>
{
    if(request.url.includes("emps"))
    {
        var emps = [{No :1 , Name : "Rohit", Address: "Pune 1"},
                    {No :2 , Name : "Mohit", Address: "Pune 2"},
                    {No :3 , Name : "Hitesh", Address: "Pune 3"}
                    ];
        response.setHeader("content-type", "application/json");
        response.write(JSON.stringify(emps));
        //response.write("Ye le Emps data");
    }
    else if(request.url.includes("products"))
    {
            var products = [{No: 1, Title: "Product 1"},
                            {No: 2, Title: "Product 2"}
                            ];
            response.setHeader("content-type", "application/json");
            response.write(JSON.stringify(products));
            //response.write("Ye le Products data");
    }
    else
    {
        response.setHeader("content-type", "text/html");
        response.write("<h1>Hi from my own node server!</h1>");
        // response.setHeader("content-type", "text/plain");
        // response.write("Hi from my own node server!");
    }
    response.end();
});
helper.listen(9999, ()=>{
    console.log("Server Started Listening on port 9999 ....")
})