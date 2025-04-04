const express = require('express')
const dotenv = require('dotenv').config();
const bodyParser = require('body-parser');
const path = require("path");
const routes = require('./routes/route');
const db = require('./config/db');
const cors=require("cors")
// const express_fileupload = require('express-fileupload');


const page_routes = require('./routes/render-page');
const manager_page_routes = require('./routes/manager-page');

const app = express();
app.use(cors())
// app.use(express_fileupload());

app.use(express.static(path.join(__dirname,'public')));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine","ejs");
const port = 3000;

app.get('/hr',(req,res)=>{
    res.render('hrpr');
})




app.use('/', routes);
app.use('/emp/', page_routes);
app.use('/manager/', manager_page_routes);

// app.listen(port, () => console.log(`${port}!`))
app.listen(port, () => {
    console.log(`app listening on port: ${port}`)
    console.log(`http://localhost:${port}`);
})
