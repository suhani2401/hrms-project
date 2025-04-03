// exports.homePage = (req,res)=>{
//     res.send("hello...")
// }


const {db} = require("../config/db");
const { sendResponse } = require("../helper/generalResponse");
const bcrypt = require("bcrypt");
const jwt=require("jsonwebtoken");
const { registrationSchema } = require("../middleware/registrationSchema");
const { func } = require("joi");

// function homePage(req, res) {
//   res.send("hello");
// }


// -------------------  VALIDATING USER -------------------

async function validateUserData(req, res, next) {
  try {
    console.log(req.body);
    const {
      fname,
      lname,
      email,
      gender,
      address,
      state,
      city,
      phone,
      emergency_phone,
      dob,
      zip_code,
      expt_ctc,
      marital_status,
      qualification,
      board,
      passing_year,
      percentage,
    } = req.body;
    const response = await registrationSchema.validateAsync({
      fname,
      lname,
      email,
      gender,
      address,
      state,
      city,
      phone,
      emergency_phone,
      dob,
      zip_code,
      expt_ctc,
      marital_status,
      qualification,
      board,
      passing_year,
      percentage,
    });
    console.log(response);
    let qualificationLength = qualification.length;
    if (
      qualificationLength === board.length &&
      qualificationLength === passing_year.length &&
      percentage.length === qualificationLength
    ) {
      // sendResponse(res, 200, "Validation Successfull");

      console.log("validation successful");
      next();
    } else {
      sendResponse(res, 500, "education fields are not in same length");
    }
  } catch (error) {
    console.log("error in registration validation", error);
    console.log("error in registration validation", error.details[0].message);
    sendResponse(res, 500, error.details[0].message);
  }
}

// ----------------     REGISTRATION -------------------

async function newRegistration(req, res) {

  console.log("user registration form data: ", req.body);
  // console.log("this is my file: ",req.file); 

  const {
    fname,
    lname,
    email,
    gender,
    address,
    state,
    city,
    phone,
    emergency_phone,
    dob,
    zip_code,
    expt_ctc,
    marital_status,
    qualification,
    board,
    passing_year,
    percentage,
    company_name,
    from_date,
    to_date,
    designation
  } = req.body;

  // console.log(fname);
  // console.log(dob);
  try {


    // -----------   data insertion for bd -------------



    let sql1 = `insert into employee_bd ( fname, lname, email, gender, address, state, city, phone, emergency_phone, dob, zip_code, expt_ctc, marital_status) values (?,?,?,?,?,?,?,?,?,?,?,?,?) `;

    let [result1, index1] = await db.query(sql1, [
      fname,
      lname,
      email,
      gender,
      address,
      state,
      city,
      phone,
      emergency_phone,
      dob,
      zip_code,
      expt_ctc,
      marital_status
      // qualification,
      // board,
      // passing_year,
      // percentage
    ]);

    console.log("result from employee basic details : ", result1);

    // let last_insertedId=result1.insertId;
    

    console.log("-----------------------------------------------------");



    // -----------   data insertion for education-------------
    let user_id = result1.insertId;
    let insert_edu_details_sql = `INSERT INTO employee_qualification ( user_id, qualification, board, passing_year, percentage) VALUES ? `;

    // let insert_edu_details_sql = `update employee_qualification set qualification=?, board=?, passing_year=?, percentage=? where user_id=${last_insertedId} `  ;

    let qualificationLength = qualification.length;
      let education_details=[];
    for (i = 0; i < qualificationLength; i++) {
      education_details.push([])
      education_details[i].push(user_id),
      education_details[i].push(qualification[i]),
      education_details[i].push(board[i]),
      education_details[i].push(passing_year[i]),
      education_details[i].push(percentage[i])
        // qualification[i],
        // board[i],
        // passing_year[i],
        // percentage[i]
    }
    console.log("this is my education details array: ",education_details);

    let [result,index]=await db.query(insert_edu_details_sql,[education_details])

    console.log(`data inserted in education details`,result);


    // -----------   data insertion for user experiance -------------

    let expArr = [];

    for (i = 0; i < req.body.company_name.length; i++) {
      expArr.push([]);

      // user id will come here
      expArr[i].push(user_id),
      expArr[i].push(req.body.company_name[i]);
      expArr[i].push(req.body.from_date[i]);
      expArr[i].push(req.body.to_date[i]);
      expArr[i].push(req.body.designation[i]);
    }

    console.log("experiance array: ", expArr);

    let sql2 = `insert into employee_workex (user_id,company_name,from_date,to_date,designation) values ? `;

    let [result2, index2] = await db.query(sql2, [expArr]);
    console.log("result from work experiance : ", result2);
    return sendResponse(res,200,"user data inserted in db");
  } catch (error) {
    console.log(error);
    return sendResponse(res,500,"something went wrong");
  }


}

// --------------       RESET PASSWORD      ------------
async function resetPassword(req, res) {
  try {
    console.log("inside the reset password....");
    console.log("password data: ", req.body);
    console.log("cookie data: ",req.cookies);

    //  ----------------------------------------------------------------------------
    //  we will use cookies for storing the data
    // we need user id from here
    // according to that we will store the password
    // let assume id=1;

    // let email_id = 16;
    let user_id=req.cookies.user_id

    let password = req.body.password;

    //generating the bcrypt password
    const saltRounds = 10;
    const hashPassword = bcrypt.hashSync(password, saltRounds);

    console.log("hash password: ", hashPassword);

    let sql1 = `update  employee_bd set password="${hashPassword}" where user_id="${user_id}"`;

    let [result1, index1] = await db.query(sql1);

    console.log(result1);
    return sendResponse(res,200,"password reset successfully");
  } catch (error) {
    console.log("Error from reset password: ", error);
    return sendResponse(res,500,"something went wrong");
  }
}

// --------------       VALIDATION FOR  RESET PASSWORD      --------------------------
async function resetPassValidation(req, res, next) {
  console.log("inside the resetPassValidation....");

  // we need user id from here
  // according to that we will store the password
  // let assume id=1;

  console.log("data: ", req.body);

  if (req.body.password == req.body.confrm_password) {
    console.log("password validated...");
    next();

  } else {
    console.log("password does not matched...");
  }
}

// -----------          LOGIN       ------------------------
async function validateLogin(req, res) {
  // get data from token or cookies
  // we require user-id and password

  try {
    console.log("data for login validation: ", req.body);
    let userPassword = req.body.password;

    let email_id = req.body.email_id;
    console.log("id for login: ", email_id);

    let sql = `select * from employee_bd where email="${email_id}"`;
    // console.log();

    let [result, index] = await db.query(sql);
    // console.log("result from login validation: ",index);
    console.log("user is present in database: ", result);
    console.log("length of the data: ", result.length);

    if (result.length == 1) {
      let sql1 = `select password from employee_bd where email="${email_id}"`;

      let [result, index] = await db.query(sql1);

      let dbPass = result[0].password;
      console.log(dbPass);

      let validatePass = await bcrypt.compare(userPassword, dbPass);
      console.log("result from password validation: ", validatePass);

      if (validatePass) {
        console.log("password validated: ", validatePass);


        // ------ genrating token---------
        let sql2 = `select user_id from employee_bd where email="${email_id}"`;
        let [result2,index2]=await db.query(sql2);
        console.log(result2);
        
        let token=jwt.sign({user_id:result2[0].user_id,email:"abc@gmail.com"},process.env.SECRET_KEY,{expiresIn:'1h'});
        console.log("this is my token: ",token);

        // let decode=jwt.verify(token,process.env.SECRET_KEY);
        // console.log(decode);


        // setting cookie
        
        res.cookie("user_id",result2[0].user_id)
        res.cookie("email_id", req.body.email_id);
        res.cookie("token",token)
        // res.json("password validated...");
        return sendResponse(res,200,"login successful");
      } else {
        console.log("password invalid");
        // res.json("Invalid credentials");
        return sendResponse(res,500,"invalid credentials");
      }
    }
  } catch (error) {
    console.log("Error: ", error);
    return sendResponse(res,500,"something went wrong");
  }
}

// -----------------    CHECKING COOKIE   ----------------------------
async function getCookie(req, res) {
  console.log("fetching cookie data: ");
  console.log(req.cookies);
  let email = req.cookies.email_id;
  console.log("email of the user: ", email);
  // res.clearCookie('fname');

  // res.cookie("fname",data.fname)
}

// --------------------- LEAVE FORM ------------------------------------
async function submitLeave(req, res) {
  try {
    console.log("data of leave application : ", req.body);

    console.log("cookies: ",req.cookies);

    // user id from cookie
    let user_email = req.cookies.email_id;
    console.log("user email :", user_email);

    // let email_id

    // let sql1 = `select email_id from employee_bd where email="${user_email}"`;
    // let [result1, index1] = await db.query(sql1);
    // console.log("User id :", result1[0].email_id);

    // let email_id = result1[0].email_id;


    // fetching user id from the token
    let tokenDecode=jwt.verify(req.cookies.token,process.env.SECRET_KEY);
    console.log("decoded token: ",tokenDecode);
    // let user_id=tokenDecode.id
    let user_id=req.cookies.user_id 
    // let user_id="35";


    let { leave_type, leave_reason, date, status } = req.body;

    let sql = `insert into employee_leaves(user_id,leave_type,leave_reason,date,status) values 
    ("${user_id}","${leave_type}","${leave_reason}","${date}","${status}")`;

    let [result2, index2] = await db.query(sql);
    console.log("data inserted into leave table: ", result2);
    return sendResponse(res,200,"data inserted into leave table");


  } catch (error) {
    console.log("Error from submit Leave", error);
     return sendResponse(res,500,"something went wrong");
  }
}

// --------------------  EXPENSE  FORM --------------------------------
async function submitExpense(req, res) {
  console.log("inside the expense form...");
  console.log("this is expense file: ",req.file);

  try {
    // ----------- FETCHING USER ID -------------
    let user_email = req.cookies.email_id;
    console.log("cookie: ",req.cookies);
    let tokenDecode=jwt.verify(req.cookies.token,process.env.SECRET_KEY);
    console.log(tokenDecode);
    // let user_id=tokenDecode.id

    // let user_id="35";
    let user_id=req.cookies.user_id
    //  --------------------- SETTING FORM DATA -----------------------

    console.log("Data from expense form: ", req.body);

    let {
      title,
      category,
      description,
      amount,
      bill_date,
      payment_method,
      approve_status,
    } = req.body;



    let path=req.file.path.split("/");
    console.log("new path: ",path);
    path.shift();
    let expenseFilePath=path.join("/");
    console.log("new path: ",expenseFilePath);




    let sql2 = `insert into employee_expenses (user_id,title,category,description,amount,bill_date,payment_method,approve_status,expenseFile) 
    values ("${user_id}","${title}","${category}","${description}","${amount}","${bill_date}","${payment_method}","${approve_status}","${expenseFilePath}")`;

    let [result2, index2] = await db.query(sql2);

    console.log("data inserted in expense form: ", result2);
    return sendResponse(res,200,"data inserted expense form");
  } catch (error) {
    console.log("Error in expense form: ", error);
    return sendResponse(res,500,"something went wrong");
  }


}


// ----------------     TOKEN VALIDATION    ----------------------------------
async function validateToken(req,res,next) {
  
  console.log("inside the validate token: ");

try{

  let valid=await jwt.verify(req.cookies.token,process.env.SECRET_KEY);
  console.log(valid);
  next();
}catch(error){
  console.log("Error from token validation: ",error.message);
  // res.json("Access Denied...")
  sendResponse(res,400,error.message)
}



}


//  -------------------------- for uploading file     -------------------
async function handleFile(req,res) {
  console.log("this is my file.. ",req.file);

  // console.log(object);
  try{

    let path=req.file.path.split("/");
    console.log("new path: ",path);
    path.shift();
    let newPath=path.join("/");
    console.log("new path: ",newPath);

  let userId=34
    let sql=`update employee_bd set cvFile="${newPath}" where user_id=${userId}`
    let[result,index]=await db.query(sql);
    console.log(result);
  }catch(error){
    console.log("Error in storing the file: ",error);
  }
}

async function getFile(req,res) {
  console.log("inside the file ");
  let userId=34 
  let sql=`select cvFile from employee_bd where user_id=${userId}`;

  let [result,index]=await db.query(sql);
  console.log(result[0]);
  let filePath=result[0].cvFile;
  console.log(filePath);

  res.json(filePath)

}


// exports.homePage = (req, res) => {
//     res.render("Candidate_form");
// }

function homePage(req,res){
  res.render("Candidate_form");
}

function loginPage(req,res){
      console.log(req.body);
    res.render("LoginPage")
}


function setPassword(req,res){
      res.render("SetPassword")
}

function submitdata(req,res){
      console.log(req.body,req.file);
    res.json("hello")
}

function loginuser(req,res){
      console.log(req.body);
     res.json("halooooooo");
}

function setPASS(req,res){
      console.log(req.body);
    res.json("helllloooo");
}


// exports.loginPage = (req, res) => {
//     console.log(req.body);
//     res.render("LoginPage")
// }

// exports.setPassword = (req, res) => {
//     res.render("SetPassword")
// }

// exports.submitdata = (req, res) => {
//     console.log(req.body,req.file);
//     res.json("hello")
// }

// exports.loginuser = (req, res) => {
//     console.log(req.body);
//      res.json("halooooooo");
// }


// exports.setPASS = (req, res) => {
//     console.log(req.body);
//     res.json("helllloooo");
// }



module.exports = {
  newRegistration,
  homePage,
  validateUserData,
  resetPassword,
  resetPassValidation,
  validateLogin,
  getCookie,
  submitLeave,
  submitExpense,
  handleFile,
  getFile,
  validateToken,

  loginPage,
  setPASS,
  loginuser,
  setPassword,
  submitdata


};