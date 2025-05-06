const express = require("express");
const { newRegistration, homePage, validateUserData, resetPassword, resetPassValidation, validateLogin, getCookie, submitLeave, submitExpense, handleFile, getFile, validateToken, fetchProfileData, editProfile, logOut, changePassword, removeFile, getLeaves,getExpense, getAttendance, ForgotPassPage, removeProfilePic, cancelExpense, cancelLeave, validateLeaveDate, validateExpenseDate } = require("../controllers/controller");
const {uploadCv,uploadExpense, uploadDocs, upload,uploadHoliday, uploadnew} = require("../config/multer");
const { submitdata ,loginPage,loginuser,setPassword,setPASS} = require("../controllers/controller");
const { uploadResume, uploadNothing } = require("../middleware/multer");
const { listData, listEmployee, permissionEdit, onboardForm, updateOnboard, resetPage, updatePassword, allLeaves, approveLeave, getAllCheckinData, setData, getUserBreakinData, getUserCheckinData, onReject, listComment, validateOnBoardDate } = require("../controllers/hr-controller/hrPage");
// const { resignListing, resignApprove, resignSearchFilter, resignDateFilter, resignInsert,basicInforesignation ,resignReject} = require("../controllers/hr-controller/resign");
// const multer = require('multer');
// const upload = multer();
const empLeaveValidation = require("../middleware/emp_leaves_validation");

const empExpVal = require("../middleware/emp_expense_validation");

// const { homePage } = require("../controllers/controller");
const { checkInTime } = require("../controllers/checkInAndOut");
// const multer = require('multer');
const { checkOutTime } = require("../controllers/checkInAndOut");
const { breakInTime } = require("../controllers/breakInAndOut");
const { breakOutTime } = require("../controllers/breakInAndOut");
const { comment, getComments, addComment } = require("../controllers/comment");
const { dashboardSummary } = require("../controllers/dashboardSummary");
const { attendanceSummary } = require("../controllers/attendanceSummary");
// const upload = multer()
const routes = express.Router();
const db = require("../config/db");
const {
  validatePassword,
  validationForTeam,
  holidayValidation,
  validatePermission,
  validateOnboard,
  interViewScheduleVal,
} = require("../middleware/hrvalidation");
const {
  leaveData,
  birthdays,
  listing_leave_hr,
} = require("../controllers/hr-controller/calender");
const {
  filterName,
  filterDate,
  checkin,
  checkout,
  breakout,
  onDate,
  onCommentName,
} = require("../controllers/hr-controller/hrFilter");
const {
  handleDriverDocumentCloudinary,
  editCloudinary,
  DocumentCloudinary,
} = require("../middleware/cloudinaryMidd");
const {
  fileValidator,
  editProfileValidator,
} = require("../middleware/fileValidation");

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

const cookie = require("cookies");
const cookieParser = require("cookie-parser");
// const uploadCv = require("../config/multer");
routes.use(cookieParser());

// routes.get('/',homePage);

// routes.post('/sendData',uploadnew.single("cvFile"),fileValidator,DocumentCloudinary,validateUserData,newRegistration)

// routes.post("/resetPassword",upload.none(),resetPassword)

// routes.post("/validateLogin",upload.none(),validateLogin)

routes.get("/getCookie", getCookie);

routes.post("/submitLeave",validateToken,upload.none(),empLeaveValidation,validateLeaveDate,submitLeave)
routes.post("/cancel-expense",validateToken,cancelExpense);
routes.post("/cancel-leave",validateToken,cancelLeave);

// ---------------  expense form ---------------------

routes.post("/submitExpense",validateToken,uploadnew.single("bill"),fileValidator,DocumentCloudinary,empExpVal,validateExpenseDate,submitExpense)



//  for handling the files

routes.post("/handleFile", uploadCv.single("cvFile"), handleFile);
routes.get("/file", (req, res) => {
  res.render("file");
});
routes.get("/getFile", getFile);

// for examplez

// routes.post("/update",uploadCv.none(),updateHrData)
// routes.post('/sendData',upload.single("cvFile"),submitdata);

routes.get("/fetchProfileData", upload.none(), validateToken, fetchProfileData);

routes.post(
  "/edit-profile",
  validateToken,
  uploadnew.fields([
    { name: "profile_pic", maxCount: 1 },
    { name: "driving_license_file", maxCount: 1 },
    { name: "pan_file", maxCount: 1 },
    { name: "aadhar_file", maxCount: 1 },
    { name: "voter_id_file", maxCount: 1 },
    { name: "school_leaving_file", maxCount: 1 },
    { name: "marksheet_file", maxCount: 1 },
  ]),
  editProfileValidator,
  handleDriverDocumentCloudinary,
  editProfile
);

routes.post("/removeprofilepic", validateToken, removeProfilePic);

//routes.get("/logOut",logOut)

// routes.post("/changePassword",validateToken,upload.none(),changePassword)
// routes.post("/changePassword",upload.none(),setDataFromMidl,changePassword)
routes.post("/changePassword", upload.none(), changePassword);

// insert query parameter...
routes.post("/removeFile", validateToken, removeFile);

routes.get("/getLeaves",validateToken,getLeaves);
routes.get("/getExpense",validateToken,getExpense);

routes.get("/getAttendance", validateToken, getAttendance);

// routes.get('/login',loginPage);
// routes.post('/login-handle',loginuser);
// routes.get('/set-password',setPassword);

// routes.post('/setPass',setPASS);
// routes.get('/forgot-Password',ForgotPassPage)

// routes.get("/logOut",validateToken,logOut)
routes.get("/logOut", logOut);

// routes.post("/changePassword",upload.none(),changePassword)

// hr page routes
//for listing
routes.get('/hr/list-data',validateToken, listData);
routes.get('/hr/list-employee',validateToken, listEmployee)

// filter routes
// routes.get('/onboard:id',)
routes.post('/hr/filter-dashboard-name',validateToken,uploadNothing,filterName)
routes.post('/hr/filter-dashboard-date',validateToken,uploadNothing,filterDate)
// checkin filter
routes.get('/hr/filter-checkin',validateToken,checkin);
routes.get('/hr/filter-checkout',validateToken,checkout);
routes.get('/hr/filter-breakout',validateToken,breakout);
routes.get('/hr/filter-on-date',validateToken,onDate);
routes.get('/hr/filter-comment-name',validateToken,onCommentName);

routes.get('/hr/leave-listing',validateToken,listing_leave_hr)

routes.get("/hr/leave-listing", listing_leave_hr);

// for After-onboard form
// routes.get('/hr/update-onboard',onboardForm);

// for onboard update & send mail
routes.post('/hr/update-onboard',uploadNothing,validateOnboard,validateOnBoardDate,updateOnboard);
 
// on reject update & send mail
routes.post('/hr/onreject',validateToken, uploadNothing, onReject);

//allow WFH and betch allocation
routes.post('/hr/permission',validateToken, uploadNothing,validatePermission, permissionEdit);

// for reset password page
// routes.get('/hr/reset-password-page',resetPage);

// for update password
routes.post('/hr/reset-password-update',validateToken, uploadNothing, validatePassword, updatePassword);


// leaves
// routes.get('/hr/get-all-leaves',allLeaves);
// approved leave or Reject Leave update table
routes.post('/hr/approve-leave',validateToken,approveLeave);
routes.post('/hr/getComments',validateToken,listComment);
// checkin checkout of all users
routes.get('/hr/all-checkin-data',validateToken,getAllCheckinData)
// all breakin data of the user
routes.post('/hr/all-breakin-data',validateToken,getUserBreakinData)
// last checkin data of the user
routes.post('/hr/get-user-checkin',validateToken,getUserCheckinData)
// update checkout and break out on form submission   
routes.post('/hr/update-comment',validateToken,uploadNothing,setData)


/// calender on hr page
routes.post('/hr/all-leaves',validateToken,leaveData);
// birthdays on hr 
routes.post('/hr/birthdays',validateToken,birthdays)

// const multer = require('multer');

const { currentAttendance } = require("../controllers/currentAttendance");
const {
  employeeActivities,
  searchEmployeeeActivities,
  searchEmployeeActivitiesByTime,
} = require("../controllers/employeeActivities");
const { getBirthdayOfAll } = require("../controllers/getBirthdayOfAll");
const {
  holidays,
  getHolidays,
  updateHolidays,
  deleteHolidays,
  viewHolidays,
} = require("../controllers/holidaysAll");
const {
  filterLeavesType,
  filterLeaveStatus,
  filterLeavesDuration,
  leaveTypeSorting,
  byDateSorting,
} = require("../controllers/filterLeaves");
const {
  filterExpensesByType,
  filterExpenseByStatus,
  filterExpenseByBillDate,
  expenseTypeSorting,
  expenseCategorySorting,
  expenseAmountSorting,
  expenseBillSorting,
} = require("../controllers/filterExpenses");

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
routes.get("/getBirthDayOfAll", getBirthdayOfAll);
routes.get("/employeeActivities", employeeActivities);
routes.get(
  "/currentAttendanceData",
  validateToken,
  upload.none(),
  currentAttendance
);
routes.post(
  "/publicHolidays",
  uploadnew.single("file"),
  fileValidator,
  holidayValidation,
  DocumentCloudinary,
  holidays
);
routes.get("/holidaysAll", getHolidays);
routes.post(
  "/searchEmployeeeActivitiesByName",
  upload.none(),
  searchEmployeeeActivities
);
// routes.get('/searchemployeeActivitiesByTime',upload.none(),searchEmployeeActivitiesByTime)
routes.get("/viewHolidays", viewHolidays);
routes.post(
  "/searchemployeeActivitiesByTime",
  upload.none(),
  searchEmployeeActivitiesByTime
);

/*---------------------------HR Side to Update the holiday list Every Year--------------------*/
routes.post("/holidaysAll", updateHolidays);
routes.post("/deleteHoliday", deleteHolidays);

/*------------------------------------User Leaves Filter--------------------------------------------*/
routes.post('/leave/filter-leave-type',validateToken,upload.none(),filterLeavesType)
routes.post('/leave/filter-leave-duration',validateToken,upload.none(),filterLeavesDuration)
routes.post('/leave/filter-leave-status',validateToken,upload.none(),filterLeaveStatus)
routes.post('/leave/filter-leaveType-sorting',validateToken,upload.none(),leaveTypeSorting)
routes.post('/leave/filter-date-sorting',validateToken,upload.none(),byDateSorting)



/*------------------------------------User Expenses Filter--------------------------------------------*/
routes.post('/expense/filter-expense',validateToken,upload.none(),filterExpensesByType)
routes.post('/expense/filter-expense-status',validateToken,upload.none(),filterExpenseByStatus)
routes.post('/expense/filter-expense-billDate',validateToken,upload.none(),filterExpenseByBillDate)
routes.post('/expense/filter-expenseType-sorting',validateToken,upload.none(),expenseTypeSorting)
routes.post('/expense/filter-expenseCategory-sorting',validateToken,upload.none(),expenseCategorySorting)
routes.post('/expense/filter-expenseAmount-sorting',validateToken,upload.none(),expenseAmountSorting)
routes.post('/expense/filter-expenseBill-sorting',validateToken,upload.none(),expenseBillSorting)


routes.get("/check-in", upload.none(), validateToken, checkInTime);
routes.post("/check-out", upload.none(), validateToken, checkOutTime);

routes.get("/break-in", validateToken, breakInTime);
routes.get("/break-out", upload.none(), validateToken, breakOutTime);

routes.post("/comment/add", validateToken, upload.none(), addComment);
routes.get("/comment/view", validateToken, getComments);

routes.get("/attendance", validateToken, dashboardSummary);
routes.post("/emp/attendance", validateToken, attendanceSummary);

module.exports = routes;
// const { homePage, nextPage, userlist, mail } = require("../controllers/controller");
// const {expense_page, teams_page, hotline_page} = require("../controllers/pages")
// const express = require("express");
// const { homePage, nextPage, userlist, mail } = require("../controllers/controller");
const {wfh} = require('../controllers/wfh');
const { schedule_mail } = require("../controllers/hr-controller/schedule");
const {
  show_expenses,
  approve,
  expenseReject,
  search_by_category,
  search_by_expname,
  expenseHistory,
  history_search_by_category,
  history_search_by_expname,
} = require("../controllers/hr-controller/expense");
const { hotline2, status, search_by_dept } = require("../controllers/hotline");
const {
  teams,
  newTeam,
  endTeam,
  fetch_team_member,
  search_by_teamName,
  getTeamData,
  EditTeam,
} = require("../controllers/hr-controller/team");
const {
  forget_password,
  forget_reset_password,
} = require("../controllers/hr-controller/forget_password");
const {
  resignListing,
  resignApprove,
  resignReject,
  resignInsert,
  basicInforesignation,
  resignSearchFilter,
  resignDateFilter,
  resignationApplied,
} = require("../controllers/hr-controller/resign");
const {
  hrDashboardFilterEmployee,
  hrDashboardFilterCandidate,
} = require("../controllers/hr-controller/hrDashboardFilter");
const {
  hrAttendanceFilterByActivityStatus,
  hrAttendanceSearchByName,
  hrAttendanceFilterByDate,
} = require("../controllers/hr-controller/hrAttendanceFilter");
const resignationValidation = require("../middleware/resignation_validation");
const multer = require("multer");
const { sendResponse } = require("../helper/sendResponse");
// const routes = express.Router();

routes.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    console.log("error from files", err.message);
    return sendResponse(res, 400, err.message);
  } else if (err) {
    console.log("error---------------------- ", err);
    return sendResponse(res, 500, err.message);
  }
  next();
});

// scheduling mail

routes.post(
  "/hr/schedule_mail",
  uploadNothing,
  interViewScheduleVal,
  schedule_mail
);

//wfh

routes.get('/wfh',validateToken,wfh)

//employee expenses

routes.get("/hr/show_expenses", show_expenses);
routes.post("/hr/approve", uploadNothing, approve);
routes.post("/hr/reject", uploadNothing, expenseReject);
routes.post("/hr/search_by_category", uploadNothing, search_by_category);
routes.post("/search_by_expname", uploadNothing, search_by_expname);
routes.get("/hr/expenseHistory", expenseHistory);
routes.post(
  "/hr/history_search_by_category",
  uploadNothing,
  history_search_by_category
);
routes.post(
  "/history_search_by_expname",
  uploadNothing,
  history_search_by_expname
);

//hotline


routes.get('/hotline', validateToken,hotline2);
routes.post('/status', validateToken,uploadNothing,status);
routes.post('/search_by_dept',validateToken,uploadNothing,search_by_dept);
// routes.get('/show_profile', show_profile);

routes.get("/hr/teams", teams);
routes.post("/hr/newTeam", uploadNothing, validationForTeam, newTeam);
routes.post("/hr/endTeam", uploadNothing, endTeam);
routes.post("/hr/search_by_teamName", uploadNothing, search_by_teamName);
routes.post("/hr/fetch_team_member", uploadNothing, fetch_team_member);
routes.post("/hr/getTeamData", getTeamData);
routes.post("/hr/editTeam", uploadNothing,validationForTeam, EditTeam);

//forget password


// Hr and user Side resign-------------------------------------

routes.get('/resignationApplied',validateToken,resignationApplied)
routes.get('/getInfoResignation',validateToken,basicInforesignation)
routes.post('/resign',validateToken,uploadNothing,resignationValidation,resignInsert)
routes.get('/hr/resign-listing',resignListing)
routes.post('/hr/resign-approve',resignApprove)
routes.post('/hr/resign-reject',resignReject)
routes.post('/hr/resign-search-filter',uploadNothing,resignSearchFilter)
routes.post('/hr/resign-date-filter',uploadNothing,resignDateFilter)

/*-------------------------HR Side Dashboard Filter-------------------------------------------- */
routes.post(
  "/hr/searchEmployee-listByName",
  uploadNothing,
  hrDashboardFilterEmployee
);
routes.post(
  "/hr/searchCandidate-listByName",
  uploadNothing,
  hrDashboardFilterCandidate
);
routes.post(
  "/hr/attendance/filterByActivityStatus",
  uploadNothing,
  hrAttendanceFilterByActivityStatus
);
routes.post(
  "/hr/attendance/searchByName",
  uploadNothing,
  hrAttendanceSearchByName
);
routes.post(
  "/hr/attendance/filterByDate",
  uploadNothing,
  hrAttendanceFilterByDate
);

module.exports = routes;
