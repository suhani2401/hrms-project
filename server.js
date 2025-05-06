const express = require('express')
const dotenv = require('dotenv').config();
const bodyParser = require('body-parser');
const path = require("path");
const routes = require('./routes/route');
const db = require('./config/db');
const cors=require("cors")
const conn = require("./config/db");
const {cloudinaryConnect, DocumentCloudinary} = require('./middleware/cloudinaryMidd')
const page_routes = require('./routes/render-page');
const manager_page_routes = require('./routes/manager-page');
const { fileValidator } = require('./middleware/fileValidation');
const { validateUserData, newRegistration, resetPassword, validateLogin, homePage, loginPage, loginuser, setPassword, ForgotPassPage, setPASS } = require('./controllers/controller');
const { uploadnew, upload } = require('./config/multer');
const empMiddleware = require('./middleware/empMiddleware');
const cookieParser=require("cookie-parser");
const managerMiddleware = require('./middleware/managerMiddleware');
const { uploadNothing } = require('./middleware/multer');
const { forget_password, forget_reset_password } = require('./controllers/hr-controller/forget_password');
// const uploadCv = require("../config/multer");


const app = express();
// app.all("*",()=>{console.log("jksbcf")})
app.use(cookieParser());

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
//app.use(express.static(path.join(__dirname,'public')));
//app.use(express.json());
app.set("view engine","ejs");
const port = 3000;
cloudinaryConnect();

app.get('/',homePage);
app.post('/sendData',uploadnew.single("cvFile"),fileValidator,DocumentCloudinary,validateUserData,newRegistration)



app.post("/validateLogin",upload.none(),validateLogin)

app.get('/login',loginPage);
app.post('/login-handle',loginuser
);

app.get('/set-password',setPassword);
app.post("/resetPassword",upload.none(),resetPassword)
// app.post('/setPass',setPASS);

app.get('/forgot-Password',ForgotPassPage);
app.post('/forget_password', uploadNothing,forget_password
);
// app.post('/forget_reset_password',uploadNothing,forget_reset_password);


// app.get('/hr',(req,res)=>{
//     res.render('hrpr');
// })

app.use('/emp/',empMiddleware, page_routes);
app.use('/manager/', empMiddleware,managerMiddleware,manager_page_routes);
app.use('/',empMiddleware,routes);



app.listen(port, () => {
    console.log(`http://localhost:${port}`);
});

                                                                                            






