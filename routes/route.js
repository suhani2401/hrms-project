const express = require("express");
const { homePage, validateUserData, insertEmpDetails } = require("../controllers/controller");
// const { uploadNothing } = require("../middleware/multer");
const routes = express.Router();
const multer = require('multer');
const upload = multer();

routes.post('/',upload.none(),validateUserData,insertEmpDetails);

module.exports = routes;  