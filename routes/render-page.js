const express = require("express");
const { dashboard,
        hotline,
        attendance,
        leaves,
        expense_claims,
        manager,
        self_profile,
        edit_profile,
        emp_profile,
        change_password
    } = require("../controllers/page-controller");

    const {validateToken2, validateToken} = require("../controllers/controller");    

const page_routes = express.Router();
    
page_routes.get('/dashboard', dashboard);
page_routes.get('/hotline', hotline);
page_routes.get('/attendance', attendance);
page_routes.get('/leaves', leaves);
page_routes.get('/expense-claims', expense_claims);
page_routes.get('/manager-panel', manager);
page_routes.get('/profile', self_profile);
page_routes.get('/emp-profile',validateToken2, emp_profile);
page_routes.get('/edit-profile', edit_profile);
page_routes.get('/change-password', change_password);

module.exports = page_routes;