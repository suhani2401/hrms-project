const express = require('express')
const dotenv = require('dotenv').config();
const bodyParser = require('body-parser');
const path = require("path");
const routes = require('./routes/route');
const db = require('./config/db');
const cors=require("cors")
const conn = require("./config/db");
const {cloudinaryConnect} = require('./middleware/cloudinaryMidd')
const page_routes = require('./routes/render-page');
const manager_page_routes = require('./routes/manager-page');
const jwt = require('jsonwebtoken');
const { error } = require('console');
const app = express();

app.use((error,req,res,next)=>{
    console.log(error.field);
    
})
app.use(cors({
    origin : '*',
    credentials :true
}));

app.use(express.static(path.join(__dirname,'public')));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname,'public')));
app.use(express.json());
app.set("view engine","ejs");
const port = 3000;
cloudinaryConnect();
app.get('/hr',(req,res)=>{
    res.render('hrpr');
})



// app.get('/hr',(req,res)=>{
//     res.render('hrpr');
// })






app.use('/', routes);
app.use('/emp/', page_routes);
app.use('/manager/', manager_page_routes);

app.listen(port, () => {
    console.log(`http://localhost:${port}`);
});

                                                                                            






