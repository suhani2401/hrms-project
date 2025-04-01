const express = require('express')
const dotenv = require('dotenv').config();
const bodyParser = require('body-parser');
const path = require("path");
const routes = require('./routes/route');
const conn = require("./config/db");
const express_fileupload = require('express-fileupload');

const app = express();

// app.use('/public', express.static('public'));
app.use(express.static(path.join(__dirname,'public')));
// app.use('/uploads', express.static(path.join(__dirname,'public/uploads')));

// app.use('/uploads', express.static('uploads'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express_fileupload());
app.use(express.json());

app.set("view engine","ejs")
const port = 3000 


app.use('/', routes);
app.listen(port, () => console.log(`${port}!`))