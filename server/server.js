
const express = require('express')// import express
const mongoose = require('mongoose');
const cookieparser = require('cookie-parser');
const cors = require('cors');

//create a database connection -> we can also create a
// seperate file for this and the import/ use that file here and this is better way  
mongoose 
.connect('mongodb+srv://sakshiarya884_db_user:Umang1309@cluster0.tp4inw2.mongodb.net/Ecommerce-pr')
.then(()=>console.log('mongodb connected'))
.catch((error) => console.log(error));


const app = express(); // create app
const PORT = process.env.PORT || 5000;

app.use(
    cors({
        origin : 'http://localhost:5173/', 
        methods : ['GET', 'POST', 'DELETE', 'PUT'],
        allowedHeaders : [
            "content-type", 
            'Authorization',
            'Cache-control',
            'Expires',
            'Pragma'
        ], 
         credentials : true
    })
);
app.use(cookieparser());
app.use(express.json());

app.listen(PORT, ()=> console.log('server is now running on port ${PORT}'))