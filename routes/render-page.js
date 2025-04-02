const express = require("express");
const { dashboard,
        hotline,
        attendance,
        leaves,
        expense_claims,
        manager,
        self_profile
    } = require("../controllers/page-controller");
const page_routes = express.Router();

page_routes.get('/dashboard', dashboard);
page_routes.get('/hotline', hotline);
page_routes.get('/attendance', attendance);
page_routes.get('/leaves', leaves);
page_routes.get('/expense-claims', expense_claims);
page_routes.get('/manager-panel', manager);
page_routes.get('/self/profile', self_profile);

module.exports = page_routes;