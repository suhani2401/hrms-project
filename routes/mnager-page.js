const express = require("express");
const { 
        manager   ,hrdashboard 
    } = require("../controllers/page-controller");
const manager_page_routes = express.Router();


manager_page_routes.get('/manager-panel', manager);
manager_page_routes.get('/dashboard', hrdashboard);

module.exports = manager_page_routes;