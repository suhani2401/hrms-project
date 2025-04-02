const express = require("express");
const { newRegistration, homePage, validateUserData, resetPassword, resetPassValidation, validateLogin, getCookie, submitLeave, submitExpense, handleFile, getFile, validteToken, validateToken } = require("../controllers/controller");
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

routes.post("/submitLeave",validateToken,upload.none(),submitLeave)

// ---------------  expense form ---------------------

routes.post("/submitExpense",validateToken,upload.none(),submitExpense)


//  for handling the files

routes.post("/handleFile",upload.single("cvFile"),handleFile)
routes.get("/file",(req,res)=>{
  res.render("file")
})
routes.get("/getFile",getFile)


// for example

// routes.post("/update",upload.none(),updateHrData)

module.exports = routes;  