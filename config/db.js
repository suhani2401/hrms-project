const mysql = require("mysql2");
const dotenv = require('dotenv').config();

const db = mysql.createConnection({
    host : process.env.HOST,
    user : process.env.USER,
    password : process.env.PASSWORD,
    database : "Twitter" 
}).promise();

db.connect((err)=>{
    if(err){
        console.log(err); 
    }else{
        console.log("db connected");
        
    }
})

module.exports = db;