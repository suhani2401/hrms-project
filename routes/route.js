const express = require("express");
const { homePage ,submitdata ,loginPage,loginuser,setPassword,setPASS} = require("../controllers/controller");
// const { getInsertedData,updateOnboard, mailer } = require("../controllers/hrController");
const { uploadResume, uploadNothing } = require("../middleware/multer");
const { listData, onboardForm, updateOnboard, resetPage, updatePassword, allLeaves, approveLeave, getAllCheckinData, setData, getUserBreakinData, getUserCheckinData, onReject, filterList, filterName, filterDate } = require("../controllers/hr-controller/hrPage");

const multer = require('multer');
// const upload = multer();

const routes = express.Router();
const db = require("../config/db");
const { validatePassword } = require("../middleware/hrvalidation");
const { leaveData, birthdays } = require("../controllers/hr-controller/calender");

routes.get('/',homePage);

routes.post('/sendData',uploadResume,submitdata);

routes.get('/login',loginPage);
routes.post('/login-handle',loginuser);
routes.get('/set-password',setPassword);
routes.post('/setPass',setPASS);


// // for view registered details
// routes.get('/hr/get-inserted-data',upload.none(),listData);
// routes.post('/hr/update-onboard',upload.none(),updateOnboard);
// routes.get('/hr/update-mail',upload.none(),mailer);


// hr page routes
//for listing
routes.get('/hr/list-data',listData);
routes.post('/hr/filter-name',uploadNothing,filterName)
routes.post('/hr/filter-date',uploadNothing,filterDate)

// for After-onboard form
// routes.get('/hr/update-onboard',onboardForm);


// for onboard update & send mail
routes.post('/hr/update-onboard',uploadNothing,updateOnboard);
 
// on reject update & send mail
routes.get('/hr/onreject',onReject);

// for reset password page
// routes.get('/hr/reset-password-page',resetPage);


// for update password
routes.post('/hr/reset-password-update',uploadNothing,validatePassword,updatePassword);


// leaves
routes.get('/hr/get-all-leaves',allLeaves);
// approved leave or Reject Leave update table
routes.get('/hr/approve-leave',approveLeave);

// checkin checkout of all users
routes.get('/hr/all-checkin-data',getAllCheckinData)
// all breakin data of the user
routes.get('/hr/all-breakin-data',getUserBreakinData)
// last checkin data of the user
routes.get('/hr/get-user-checkin',getUserCheckinData)
// update checkout and break out on form submission   ////////////////with joi validation remaining
routes.post('/hr/set-breakin-data',setData)


/// calender on hr page
routes.get('/hr/all-leaves',leaveData);
// birthdays on hr 
routes.get('/hr/birthdays',birthdays)
// const multer = require('multer');

const { currentAttendance } = require("../controllers/currentAttendance");
const { employeeActivities, searchEmployeeeActivities, searchEmployeeActivitiesByTime } = require("../controllers/employeeActivities");
const { getBirthdayOfAll } = require("../controllers/getBirthdayOfAll");
const { holidays, getHolidays, updateHolidays, deleteHolidays } = require("../controllers/holidaysAll");
const { filterLeavesType, filterLeaveStatus, filterLeavesDuration, leaveTypeSorting, byDateSorting } = require("../controllers/filterLeaves");
const { filterExpensesByType, filterExpenseByStatus, filterExpenseByBillDate } = require("../controllers/filterExpenses");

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

/*------------------------------------User DashBoard----------------------------------------------*/
routes.get('/getBirthDayOfAll',getBirthdayOfAll)
routes.get('/employeeActivities',employeeActivities)
routes.get('/currentAttendance',upload.none(),currentAttendance)
routes.post('/publicHolidays',upload.single("file"),holidays)
routes.get('/holidaysAll',getHolidays)
routes.get('/searchEmployeeeActivitiesByName',upload.none(),searchEmployeeeActivities)
routes.get('/searchemployeeActivitiesByTime',upload.none(),searchEmployeeActivitiesByTime)

/*---------------------------HR Side to Update the holiday list Every Year--------------------*/
routes.post('/holidaysAll',updateHolidays)
routes.post('/deleteHoliday',deleteHolidays)


/*------------------------------------User Leaves Filter--------------------------------------------*/
routes.get('/leave/filter-leave-type',upload.none(),filterLeavesType)
routes.get('/leave/filter-leave-duration',upload.none(),filterLeavesDuration)
routes.get('/leave/filter-leave-status',upload.none(),filterLeaveStatus)
routes.get('/leave/filter-leaveType-sorting',upload.none(),leaveTypeSorting)
routes.get('/leave/filter-date-sorting',upload.none(),byDateSorting)


/*------------------------------------User Expenses Filter--------------------------------------------*/
routes.get('/expense/filter-expense-type',upload.none(),filterExpensesByType)
routes.get('/expense/filter-expense-status',upload.none(),filterExpenseByStatus)
routes.get('/expense/filter-expense-billDate',upload.none(),filterExpenseByBillDate)

module.exports = routes;  