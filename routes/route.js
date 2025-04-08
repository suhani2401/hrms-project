const express = require("express");
const { newRegistration, homePage, validateUserData, resetPassword, resetPassValidation, validateLogin, getCookie, submitLeave, submitExpense, handleFile, getFile, validateToken, fetchProfileData, editProfile, logOut, changePassword, removeFile, getLives } = require("../controllers/controller");
const {uploadCv,uploadExpense, uploadDocs, upload} = require("../config/multer");
const { submitdata ,loginPage,loginuser,setPassword,setPASS} = require("../controllers/controller");
const { uploadResume, uploadNothing } = require("../middleware/multer");
const { listData, listEmployee, permissionEdit, onboardForm, updateOnboard, resetPage, updatePassword, allLeaves, approveLeave, getAllCheckinData, setData, getUserBreakinData, getUserCheckinData, onReject } = require("../controllers/hr-controller/hrPage");
const { resignListing, resignApprove, resignSearchFilter, resignDateFilter, resignInsert,basicInforesignation ,resignReject} = require("../controllers/hr-controller/resign");
// const multer = require('multer');
// const upload = multer();

// const { homePage } = require("../controllers/controller");
const { checkInTime } = require("../controllers/checkInTime");
// const multer = require('multer');
const { checkOutTime } = require("../controllers/checkOutTime");
const { breakInTime } = require("../controllers/breakInTime");
const { breakOutTime } = require("../controllers/breakOutTime");
const { comment, getComments, addComment } = require("../controllers/comment");
const { attendance } = require("../controllers/attendance");
const { attendanceSummary } = require("../controllers/attendanceSummary");
// const upload = multer()
const routes = express.Router();
const db = require("../config/db");
const { validatePassword } = require("../middleware/hrvalidation");
const { leaveData, birthdays } = require("../controllers/hr-controller/calender");
const { filterName, filterDate, checkin, checkout, breakout, onDate, onCommentName } = require("../controllers/hr-controller/hrFilter");


// const upload = multer({
//   storage: storage,
//   fileFilter(req, file, cb) {
//     if (!file.originalname.match(/\.(png|jpg|jpeg)$/)) {
//       return cb(new Error("Please upload a Image"));
//     }
//     cb(undefined, true);
//   },
// });
// setting cookies

const cookie=require("cookies");
const cookieParser=require("cookie-parser");
// const uploadCv = require("../config/multer");
routes.use(cookieParser());
    




routes.get('/',homePage);

routes.post('/sendData',uploadCv.single("cvFile"),validateUserData,newRegistration)

routes.post("/resetPassword",upload.none(),resetPassword)

routes.post("/validateLogin",upload.none(),validateLogin)

routes.get("/getCookie",getCookie)

routes.post("/submitLeave",validateToken,upload.none(),submitLeave)

// ---------------  expense form ---------------------

routes.post("/submitExpense",validateToken,uploadExpense.single("bill"),submitExpense)



//  for handling the files

routes.post("/handleFile",uploadCv.single("cvFile"),handleFile)
routes.get("/file",(req,res)=>{
  res.render("file")
})
routes.get("/getFile",getFile)


// for example

// routes.post("/update",uploadCv.none(),updateHrData)
// routes.post('/sendData',upload.single("cvFile"),submitdata);

routes.get("/fetchProfileData", upload.none(), fetchProfileData);

routes.post(
  "/edit-profile",
  uploadDocs.fields([
    { name: "profile_pic", maxCount: 1 },
    { name: "driving_license_file", maxCount: 1 },
    { name: "pan_file", maxCount: 1 },
    { name: "aadhar_file", maxCount: 1 },
    { name: "voter_id_file", maxCount: 1 },
    { name: "school_leaving_file", maxCount: 1 },
    { name: "marksheet_file", maxCount: 1 },
  ]),editProfile
);


routes.get("/logOut",logOut)

routes.post("/changePassword",upload.none(),changePassword)

// insert query parameter...
routes.post("/removeFile",validateToken,removeFile);

routes.get("/getLives",validateToken,getLives);
// getLives

routes.get('/login',loginPage);
routes.post('/login-handle',loginuser);
routes.get('/set-password',setPassword);
routes.post('/setPass',setPASS);

routes.get("/logOut",logOut)

// routes.post("/changePassword",upload.none(),changePassword)



// hr page routes
//for listing
routes.get('/hr/list-data', listData);
routes.get('/hr/list-employee', listEmployee)

// filter routes
// routes.get('/onboard:id',)
routes.post('/hr/filter-dashboard-name',uploadNothing,filterName)
routes.post('/hr/filter-dashboard-date',uploadNothing,filterDate)
// checkin filter
routes.get('/hr/filter-checkin',checkin);
routes.get('/hr/filter-checkout',checkout);
routes.get('/hr/filter-breakout',breakout);
routes.get('/hr/filter-on-date',onDate);
routes.get('/hr/filter-comment-name',onCommentName);


// for After-onboard form
// routes.get('/hr/update-onboard',onboardForm);


// for onboard update & send mail
routes.post('/hr/update-onboard',uploadNothing,updateOnboard);
 
// on reject update & send mail
routes.post('/hr/onreject', uploadNothing, onReject);

//allow WFH and betch allocation
routes.post('/hr/permission', uploadNothing, permissionEdit);

// for reset password page
// routes.get('/hr/reset-password-page',resetPage);


// for update password
routes.post('/hr/reset-password-update', uploadNothing, validatePassword, updatePassword);


// leaves
// routes.get('/hr/get-all-leaves',allLeaves);
// approved leave or Reject Leave update table
routes.get('/hr/approve-leave',approveLeave);

// checkin checkout of all users
routes.get('/hr/all-checkin-data',getAllCheckinData)
// all breakin data of the user
routes.get('/hr/all-breakin-data',getUserBreakinData)
// last checkin data of the user
routes.get('/hr/get-user-checkin',getUserCheckinData)
// update checkout and break out on form submission   
routes.post('/hr/set-breakin-data',setData)


/// calender on hr page
routes.get('/hr/all-leaves',leaveData);
// birthdays on hr 
routes.get('/hr/birthdays',birthdays)
// const multer = require('multer');

// resignation routes /////////////////
routes.get('/getInfoResignation',basicInforesignation)
routes.post('/resign',uploadNothing,resignInsert)
routes.get('/hr/resign-listing',resignListing)
routes.post('/hr/resign-approve',resignApprove)
routes.post('/hr/resign-reject',resignReject)
routes.get('/hr/resign-search-filter',resignSearchFilter)
routes.get('/hr/resign-date-filter',resignDateFilter)



const { currentAttendance } = require("../controllers/currentAttendance");
const { employeeActivities, searchEmployeeeActivities, searchEmployeeActivitiesByTime } = require("../controllers/employeeActivities");
const { getBirthdayOfAll } = require("../controllers/getBirthdayOfAll");
const { holidays, getHolidays, updateHolidays, deleteHolidays } = require("../controllers/holidaysAll");
const { filterLeavesType, filterLeaveStatus, filterLeavesDuration, leaveTypeSorting, byDateSorting } = require("../controllers/filterLeaves");
const { filterExpensesByType, filterExpenseByStatus, filterExpenseByBillDate, expenseTypeSorting, expenseCategorySorting, expenseAmountSorting, expenseBillSorting } = require("../controllers/filterExpenses");


// const storage = multer.diskStorage({
//     destination: (req, imageFile, cb) => {
//       cb(null, "./public/uploads/holiday_image");
//     },
//     filename: (req, imageFile, cb) => {
//       cb(null, imageFile.fieldname + Date.now() + "-" + imageFile.originalname);
//     },
//   });

  // const upload = multer({
  //   storage: storage,
  //   fileFilter(req, file, cb) {
  //     if (!file.originalname.match(/\.(png|jpg|jpeg)$/)) {
  //       return cb(new Error("Please upload a Image"));
  //     }
  //     cb(undefined, true);
  //   },
  // });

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
routes.get('/expense/filter-expenseType-sorting',upload.none(),expenseTypeSorting)
routes.get('/expense/filter-expenseCategory-sorting',upload.none(),expenseCategorySorting)
routes.get('/expense/filter-expenseAmount-sorting',upload.none(),expenseAmountSorting)
routes.get('/expense/filter-expenseBill-sorting',upload.none(),expenseBillSorting)


routes.get('/check-in',upload.none(),checkInTime)
routes.get('/check-out',upload.none(),checkOutTime)

routes.get('/break-in', breakInTime)
routes.get('/break-out',upload.none(), breakOutTime)

routes.post('/comment/add',upload.none(), addComment)
routes.get('/comment/view',getComments)

routes.get('/attendance',attendance)
routes.post('/emp/attendance', attendanceSummary)

module.exports = routes;  
// const { homePage, nextPage, userlist, mail } = require("../controllers/controller");
const {expense_page, teams_page, hotline_page} = require("../controllers/pages")
// const express = require("express");
// const { homePage, nextPage, userlist, mail } = require("../controllers/controller");

const {schedule_mail} = require("../controllers/hr-controller/schedule")
const {show_expenses, approve, search_by_category, search_by_expname, expenseReject} = require("../controllers/hr-controller/expense");
const {hotline2, status, search_by_dept} = require("../controllers/hotline");
const {teams, newTeam, endTeam} = require("../controllers/hr-controller/team")
const {forget_password, forget_reset_password} = require("../controllers/hr-controller/forget_password")
// const routes = express.Router();

// scheduling mail

routes.post('/hr/schedule_mail', uploadNothing,schedule_mail);

//employee expenses

routes.get('/show_expenses', expense_page)
routes.post('/show_expenses', show_expenses);
routes.post('/approve', approve);
routes.post('/search_by_category', search_by_category);
routes.post('/search_by_expname', search_by_expname);

//hotline

// routes.get('/hotline', hotline_page)
// routes.post('/hotline', hotline2);
// routes.post('/status', status);
// routes.post('/search_by_dept', search_by_dept);

//teams

routes.get('/teams', teams_page)
routes.post('/teams', teams);
routes.post('/newTeam', newTeam);
routes.post('/endTeam', endTeam);

//forget password

routes.post('/forget_password', forget_password);
routes.post('/forget_reset_password',forget_reset_password);



module.exports = routes;
routes.post('/schedule_mail', uploadNothing,schedule_mail);

//employee expenses

routes.get('/hr/show_expenses', show_expenses);
routes.post('/hr/approve',approve);
routes.post('/hr/reject',expenseReject);
routes.post('/hr/search_by_category', uploadNothing,search_by_category);
routes.post('/hr/search_by_expname', uploadNothing,search_by_expname);

//hotline


routes.get('/hotline', hotline2);
routes.post('/status', uploadNothing,status);
routes.post('/search_by_dept', uploadNothing,search_by_dept);

//teams


routes.get('/hr/teams', teams);
routes.post('/hr/newTeam', uploadNothing,newTeam);
routes.post('/hr/endTeam', uploadNothing,endTeam);

//forget password

routes.post('/forget_password', uploadNothing,forget_password);
routes.post('/forget_reset_password',uploadNothing,forget_reset_password);



module.exports = routes;
