const express = require("express");
// const { homePage, nextPage, userlist, mail } = require("../controllers/controller");
const {expense_page, teams_page, hotline_page} = require("../controllers/pages")
const {schedule_mail} = require("../controllers/hr-controller/schedule")
const {show_expenses, approve, search_by_category, search_by_expname} = require("../controllers/hr-controller/expense");
const {hotline2, status, search_by_dept} = require("../controllers/hotline");
const {teams, newTeam, endTeam} = require("../controllers/hr-controller/team")
const {forget_password, forget_reset_password} = require("../controllers/hr-controller/forget_password")
const routes = express.Router();

// scheduling mail

routes.post('/schedule_mail', schedule_mail);

//employee expenses

routes.get('/show_expenses', expense_page)
routes.post('/show_expenses', show_expenses);
routes.post('/approve', approve);
routes.post('/search_by_category', search_by_category);
routes.post('/search_by_expname', search_by_expname);

//hotline

routes.get('/hotline', hotline_page)
routes.post('/hotline', hotline2);
routes.post('/status', status);
routes.post('/search_by_dept', search_by_dept);

//teams

routes.get('/teams', teams_page)
routes.post('/teams', teams);
routes.post('/newTeam', newTeam);
routes.post('/endTeam', endTeam);

//forget password

routes.post('/forget_password', forget_password);
routes.post('/forget_reset_password',forget_reset_password);



module.exports = routes;