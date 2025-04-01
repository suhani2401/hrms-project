const mysql = require("mysql2");
const dotenv = require('dotenv').config();

const db = mysql.createConnection({
    host : process.env.DB_HOST,
    user : process.env.DB_USER,
    password : process.env.DB_PASSWORD,
    database : "hrms_project" ,
    timezone : '+05:30'
}).promise();

db.connect((err)=>{
    if(err){
        console.log(err); 
    }else{
        console.log("db connected");
        
    }
})

module.exports = db;