const express = require("express");
const routes = express.Router();
const multer = require('multer');
const { currentAttendance } = require("../controllers/currentAttendance");
const { employeeActivities, searchEmployeeeActivities, searchEmployeeActivitiesByTime } = require("../controllers/employeeActivities");
const { getBirthdayOfAll } = require("../controllers/getBirthdayOfAll");
const { holidays, getHolidays, updateHolidays, deleteHolidays } = require("../controllers/holidaysAll");

const storage = multer.diskStorage({
    destination: (req, imageFile, cb) => {
      cb(null, "./public/uploads/holiday_image");
    },
    filename: (req, imageFile, cb) => {
      cb(null, imageFile.fieldname + Date.now() + "-" + imageFile.originalname);
    },
  });

  const upload = multer({
    storage: storage,
    fileFilter(req, file, cb) {
      if (!file.originalname.match(/\.(png|jpg|jpeg)$/)) {
        return cb(new Error("Please upload a Image"));
      }
      cb(undefined, true);
    },
  });

routes.get('/getBirthDayOfAll',getBirthdayOfAll)
routes.get('/employeeActivities',employeeActivities)
routes.get('/currentAttendance',upload.none(),currentAttendance)
routes.post('/publicHolidays',upload.single("file"),holidays)
routes.get('/holidaysAll',getHolidays)
routes.post('/holidaysAll',updateHolidays)
routes.post('/deleteHoliday',deleteHolidays)
routes.get('/searchEmployeeeActivitiesByName',upload.none(),searchEmployeeeActivities)
routes.get('/searchemployeeActivitiesByTime',upload.none(),searchEmployeeActivitiesByTime)

module.exports = routes;  