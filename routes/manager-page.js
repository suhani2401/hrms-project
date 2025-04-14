const express = require("express");
const { 
    self_profile, hr_dashboard ,hr_attendance,hr_leaves,hr_expense_claims,hr_teams,hr_resignation,
    edit_profile,
    change_password
    } = require("../controllers/page-controller");
    
const manager_page_routes = express.Router();



manager_page_routes.get('/dashboard', hr_dashboard);
manager_page_routes.get('/attendance', hr_attendance);
manager_page_routes.get('/leaves', hr_leaves);
manager_page_routes.get('/expense-claims', hr_expense_claims);
manager_page_routes.get('/teams', hr_teams);
manager_page_routes.get('/resignation', hr_resignation);
manager_page_routes.get('/profile', self_profile);
manager_page_routes.get('/edit-profile', edit_profile);
manager_page_routes.get('/change-password', change_password);


module.exports = manager_page_routes;