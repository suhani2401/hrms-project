const express = require("express");
const { newRegistration, homePage, validateUserData, resetPassword, resetPassValidation, validateLogin, getCookie, submitLeave, submitExpense, fetchProfileData } = require("../controllers/controller");
const upload = require("../config/multer");
const routes = express.Router();

// setting cookies

const cookie=require("cookies");
const cookieParser=require("cookie-parser");
routes.use(cookieParser())

routes.get('/',homePage);


routes.post('/',upload.none(),validateUserData,newRegistration)

routes.post("/resetPassword",upload.none(),resetPassValidation,resetPassword)

routes.get("/validateLogin",upload.none(),validateLogin)

// routes.get("/getCookie",getCookie)

routes.post("/submitLeave",upload.none(),submitLeave)

// ---------------  expense form ---------------------

routes.post("/submitExpense",upload.none(),submitExpense)


// ---------------  profile page ---------------------

routes.post('/userprofile',upload.none(),fetchProfileData);

// for example

// routes.post("/update",upload.none(),updateHrData)

module.exports = routes;  