const express = require("express");
const { homePage, nextPage, userlist, mail } = require("../controllers/controller");
const {schedule_mail} = require("../controllers/schedule")
const {expense_create, show_expenses, approve} = require("../controllers/expense");
const {hotline2, status} = require("../controllers/hotline");
const {teams, newTeam, endTeam} = require("../controllers/team")
const routes = express.Router();

// routes.get('/', nextPage);
routes.get('/home', homePage);
// routes.get
routes.post('/', userlist);
// routes.post('/get-users', userlist)

routes.post('/mail', mail);

routes.post('/schedule_mail', schedule_mail);

routes.post('/expense_create', expense_create);
routes.post('/show_expenses', show_expenses);
routes.post('/approve', approve);

routes.post('/hotline', hotline2);
routes.post('/status', status);

routes.post('/teams', teams);
routes.post('/newTeam', newTeam);
routes.post('/endTeam', endTeam);



module.exports = routes;