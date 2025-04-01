const express = require("express");
const { homePage } = require("../controllers/controller");
const { checkInTime } = require("../controllers/checkInTime");
const multer = require('multer');
const { checkOutTime } = require("../controllers/checkOutTime");
const { breakInTime } = require("../controllers/breakInTime");
const { breakOutTime } = require("../controllers/breakOutTime");
const { comment } = require("../controllers/comment");
const { attendance } = require("../controllers/attendance");
const { attendanceSummary } = require("../controllers/attendanceSummary");
const upload = multer()
const routes = express.Router();

routes.get('/',homePage);


routes.post('/check-in/:userId',upload.any(),checkInTime)
routes.post('/check-out/:userId',upload.any(),checkOutTime)

routes.post('/break-in/:userId', breakInTime)
routes.post('/break-out/:userId',upload.any(), breakOutTime)

routes.post('/comment/:userId',upload.any(), comment)

routes.get('/attendance/:userId',attendance)
routes.get('/attendance/summary/:userId', attendanceSummary)

module.exports = routes;  