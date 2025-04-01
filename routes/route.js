const express = require("express");
const { homePage ,submitdata ,loginPage,loginuser,setPassword,setPASS} = require("../controllers/controller");
const { uploadResume } = require("../middleware/multer");
const routes = express.Router();

routes.get('/',homePage);

routes.post('/sendData',uploadResume,submitdata);

routes.get('/login',loginPage);
routes.post('/login-handle',loginuser);
routes.get('/set-password',setPassword);
routes.post('/setPass',setPASS)
module.exports = routes;  