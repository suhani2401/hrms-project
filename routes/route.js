const express = require("express");
const { newRegistration, homePage, validateUserData, resetPassword, resetPassValidation, validateLogin, getCookie, submitLeave, submitExpense, handleFile, getFile, validteToken, validateToken } = require("../controllers/controller");
const {uploadCv,uploadExpense,upload} = require("../config/multer");
const routes = express.Router();

// setting cookies

const cookie=require("cookies");
const cookieParser=require("cookie-parser");
const uploadCvCv = require("../config/multer");
routes.use(cookieParser())
    
routes.get('/',homePage);

routes.post('/',uploadCv.single("cvFile"),validateUserData,newRegistration)

routes.post("/resetPassword",validateToken,upload.none(),resetPassValidation,resetPassword)

routes.get("/validateLogin",upload.none(),validateLogin)

routes.get("/getCookie",getCookie)

routes.post("/submitLeave",validateToken,upload.none(),submitLeave)

// ---------------  expense form ---------------------

routes.post("/submitExpense",validateToken,uploadExpense.single("expenseFile"),submitExpense)



//  for handling the files

routes.post("/handleFile",uploadCv.single("cvFile"),handleFile)
routes.get("/file",(req,res)=>{
  res.render("file")
})
routes.get("/getFile",getFile)


// for example

// routes.post("/update",uploadCv.none(),updateHrData)

module.exports = routes;  