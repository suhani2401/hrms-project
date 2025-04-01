const express = require('express')
const dotenv = require('dotenv').config();
const bodyParser = require('body-parser');
const path = require("path");
const routes = require('./routes/route');
const db = require('./config/db');

const app = express();

// app.use('/public', express.static('public'));
app.use(express.static(path.join(__dirname,'public')));
// app.use('/uploads', express.static(path.join(__dirname,'public/uploads')));

// app.use('/uploads', express.static('uploads'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine","ejs")
const port = 3000 

// console.log("above");

// db.connect((err)=>{
//   if(err){
//       console.log(err); 
//   }
//   else{
//       console.log("db connected");
      
//   }
// })

// console.log("below");


app.use('/', routes);
app.listen(port, () => console.log(`${port}!`))