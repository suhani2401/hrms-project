const express = require("express");
const {
  newRegistration,
  homePage,
  validateUserData,
  resetPassword,
  resetPassValidation,
  validateLogin,
  getCookie,
  submitLeave,
  submitExpense,
  fetchProfileData,
  file,
  editProfile,
} = require("../controllers/controller");
const upload = require("../config/multer");
const routes = express.Router();

// setting cookies

const cookie = require("cookies");
const cookieParser = require("cookie-parser");
routes.use(cookieParser());

routes.get("/", homePage);

routes.post("/", upload.none(), validateUserData, newRegistration);

routes.post(
  "/resetPassword",
  upload.none(),
  resetPassValidation,
  resetPassword
);

routes.get("/validateLogin", upload.none(), validateLogin);

// routes.get("/getCookie",getCookie)

routes.post("/submitLeave", upload.none(), submitLeave);

// ---------------  expense form ---------------------

routes.post("/submitExpense", upload.none(), submitExpense);

// ---------------  profile page ---------------------

routes.post("/userprofile", upload.none(), fetchProfileData);

routes.post("/profile", upload.single("somefile"), file);

// ---------------  edit profile page ---------------------

routes.post(
  "/edit-profile",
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

// for example

// routes.post("/update",upload.none(),updateHrData)

module.exports = routes;
