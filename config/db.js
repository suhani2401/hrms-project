const mysql = require("mysql2");
const dotenv = require('dotenv').config();
// console.log(process.env.PASSWORD);
// console.log(process.env.USER);
// console.log(process.env.HOST);
const db = mysql.createConnection({
    host : process.env.HOST,
    user : process.env.USER,
    password : process.env.PASSWORD,
    database : "hrms_project",
    timezone : "+05:30"
}).promise();

db.connect()

    .then(() => {
        console.log('Database Connected.');
    })

    .catch((err) => {
        console.log("Error while db connection: ", err);
    })

module.exports = db;