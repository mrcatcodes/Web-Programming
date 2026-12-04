const config = require('config');
const express = require('express');
const cors = require('cors');
const adminRoutes = require('./routes/admin.js');
const empRoutes = require('./routes/emps.js');
const authRoutes = require('./routes/auth.js');
const app =  express();

app.use(cors())
app.use(express.json());

app.use((request, response, next)=>{
   if(request.url.includes("login"))
    {
        next()
    }
   else
   {    
         var isTokenCarriedInRequest =false;

         if(isTokenCarriedInRequest)
         {
             //Code to check token validity
            var isValidToken = false;
            if(isValidToken)
            {
                next();
            }
            else
            {
                response.send("Invalid Token");
            }
         }
         else{
            response.send("Pls Login First.")
         }
       
   }
})

app.use('/login', authRoutes);
app.use('/emps', empRoutes);
app.use('/admin', adminRoutes)

const applicationPort = config.get("applicationPort");
app.listen(applicationPort, ()=>{console.log("server started ...")})