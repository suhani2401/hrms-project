const express = require("express");
const { homePage } = require("../controllers/controller");
const routes = express.Router();

routes.get('/',homePage);

module.exports = routes;  