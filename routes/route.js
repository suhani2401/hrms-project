const express = require("express");
const { newRegistration, homePage, validateUserData, resetPassword, resetPassValidation, validateLogin, getCookie, submitLeave, submitExpense, handleFile, getFile, validteToken, validateToken, fetchProfileData, editProfile } = require("../controllers/controller");
const {uploadCv,uploadExpense} = require("../config/multer");
const { submitdata ,loginPage,loginuser,setPassword,setPASS} = require("../controllers/controller");
// const { getInsertedData,updateOnboard, mailer } = require("../controllers/hrController");
const { uploadResume, uploadNothing } = require("../middleware/multer");
const { listData, onboardForm, updateOnboard, resetPage, updatePassword, allLeaves, approveLeave, getAllCheckinData, setData, getUserBreakinData, getUserCheckinData, onReject } = require("../controllers/hr-controller/hrPage");

const multer = require('multer');
const upload = multer();

const routes = express.Router();
const db = require("../config/db");
const { validatePassword } = require("../middleware/hrvalidation");
const { leaveData, birthdays } = require("../controllers/hr-controller/calender");
const { filterName, filterDate, checkin, checkout, breakout, onDate, onCommentName } = require("../controllers/hr-controller/hrFilter");

// setting cookies

const cookie=require("cookies");
const cookieParser=require("cookie-parser");
// const uploadCv = require("../config/multer");
routes.use(cookieParser())
    
routes.get('/',homePage);

routes.post('/',uploadCv.single("cvFile"),validateUserData,newRegistration)

routes.post("/resetPassword",validateToken,upload.none(),resetPassValidation,resetPassword)

routes.get("/validateLogin",upload.none(),validateLogin)

routes.get("/getCookie",getCookie)

routes.post("/submitLeave",validateToken,upload.none(),submitLeave)

// ---------------  expense form ---------------------

routes.post("/submitExpense",validateToken,uploadExpense.single("expenseFile"),submitExpense)



//  for handling the files

routes.post("/handleFile",uploadCv.single("cvFile"),handleFile)
routes.get("/file",(req,res)=>{
  res.render("file")
})
routes.get("/getFile",getFile)


// for example

// routes.post("/update",uploadCv.none(),updateHrData)
routes.post('/sendData',upload.single("cvFile"),submitdata);

routes.get("/fetchProfileData", upload.none(), fetchProfileData);

routes.post(
  "/editProfile",
  upload.fields([
    { name: "profile_pic", maxCount: 1 },
    { name: "driving_license_file", maxCount: 1 },
    { name: "pan_file", maxCount: 1 },
    { name: "aadhar_file", maxCount: 1 },
    { name: "voter_id_file", maxCount: 1 },
    { name: "school_leaving_file", maxCount: 1 },
    { name: "marksheet_file", maxCount: 1 },
  ]),editProfile
);



routes.get('/login',loginPage);
routes.post('/login-handle',loginuser);
routes.get('/set-password',setPassword);
routes.post('/setPass',setPASS);




// hr page routes
//for listing
routes.get('/hr/list-data',listData);
// filter routes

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
// update checkout and break out on form submission   
routes.post('/hr/set-breakin-data',setData)


/// calender on hr page
routes.get('/hr/all-leaves',leaveData);
// birthdays on hr 
routes.get('/hr/birthdays',birthdays)

module.exports = routes;  