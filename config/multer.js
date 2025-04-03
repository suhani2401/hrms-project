const multer = require("multer");
const path = require("path");
// const db = require("./db");
// var employee_id;
// async function fetchEmployeeID (){

//   const [result]=await db.query(`SELECT emp_id FROM employee_bd where user_id=1`)
//   console.log(result,"i am result");
//   employee_id=result;
// }
// fetchEmployeeID();
// console.log(employee_id,"i am ");
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    console.log(file);
    if (file.fieldname === "profile_pic") {
      if (file.mimetype === "image/jpeg") {
        cb(null, "./public/uploads");
      } else {
        cb(new Error("Only JPEG and JPG file is allowed in profile pic!"), false);
      }
    } else {
      if (file.mimetype === "application/pdf") {
        cb(null, "./public/uploads");
      } else {
        cb(new Error("Only PDF files are allowed!"), false);
      }
    }
  },
  filename: (req, file, cb) => {
    // console.log(file,"filename");
    // console.log(path.extname("hello"));
    // console.log(file.mimetype);
    // console.log(file.mimetype === "application/pdf");
    // console.log(Date.now());
    // console.log(new Date());
    cb(
      null,
      `user${req.cookies.userId}_${file.fieldname}_${new Date()}${path.extname(
        file.originalname
      )}`
    );
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

module.exports = upload;
