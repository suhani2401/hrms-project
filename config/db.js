const mysql = require("mysql2");
const dotenv = require('dotenv').config();

const db = mysql.createConnection({
    host : "192.168.22.108",
    user : "anjali",
    password : "Root@123",
    database : "hrms_project" 
}).promise();

db.connect((err)=>{
    if(err){
        console.log(err); 
    }else{
        console.log("db connected");
        
    }
})

module.exports = db;