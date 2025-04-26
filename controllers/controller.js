const db = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { registrationSchema } = require("../middleware/registrationSchema");
const { func } = require("joi");
const fs = require("fs");
const { send } = require("process");
const joi = require("joi");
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
      company_name,
      from_date,
      to_date,
      designation,
    } = req.body;

    // let path = req.files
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
    //  if(!req.file){
    //     return sendResponse(res,500,"Please upload Your Resume")
    //   }
    // console.log(path);
    // console.log("44444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444");
    // console.log(response);
    let companyLength = company_name.length;

    let qualificationLength = qualification.length;
    if (
      qualificationLength === board.length &&
      qualificationLength === passing_year.length &&
      percentage.length === qualificationLength &&
      companyLength === from_date.length &&
      companyLength === to_date.length &&
      companyLength === designation.length
    ) {
      // sendResponse(res, 200, "Validation Successfull");

      console.log("validation successful");
      next();
    } else {
      sendResponse(
        res,
        500,
        "education fields and work experience are not in same length"
      );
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
  // if(!req.file){
  //   return sendResponse(res,500,"Please Upload Your CV File")
  // }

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
    designation,
  } = req.body;

  // console.log(fname);
  // console.log(dob);

  try {
    console.log(email);

    let sql = `select * from employee_bd where email="${email}"`;
    let [result, index] = await db.query(sql);
    console.log(result[0]);
    console.log(result.length);

    if (result.length >= 1) {
      console.log("user already exist");
      return sendResponse(res, 500, "Enter diffrerent email address")
    }

    else {
      try {
        // -----------   data insertion for bd -------------
        let file = req.file;
        let url = file.secure_url;
        let sql1 = `insert into employee_bd ( fname, lname, email, gender, address, state, city, phone, emergency_phone, dob, zip_code, expt_ctc, marital_status,cvFile) values (?,?,?,?,?,?,?,?,?,?,?,?,?,?) `;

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
          marital_status,
          url
        ]);

        console.log("result from employee basic details : ", result1);

        // let last_insertedId=result1.insertId;

        console.log("-----------------------------------------------------");

        // -----------   data insertion for education-------------
        let user_id = result1.insertId;
        let insert_edu_details_sql = `INSERT INTO employee_qualification ( user_id, qualification, board, passing_year, percentage) VALUES ? `;

        // let insert_edu_details_sql = `update employee_qualification set qualification=?, board=?, passing_year=?, percentage=? where user_id=${last_insertedId} `  ;

        let qualificationLength = qualification.length;
        let education_details = [];
        for (i = 0; i < qualificationLength; i++) {
          education_details.push([]);
          education_details[i].push(user_id),
            education_details[i].push(qualification[i]),
            education_details[i].push(board[i]),
            education_details[i].push(passing_year[i]),
            education_details[i].push(percentage[i]);
          // qualification[i],
          // board[i],
          // passing_year[i],
          // percentage[i]
        }
        console.log("this is my education details array: ", education_details);

        let [result, index] = await db.query(insert_edu_details_sql, [
          education_details,
        ]);

        console.log(`data inserted in education details`, result);

        // -----------   data insertion for user experiance -------------

        let expArr = [];

        for (i = 0; i < req.body.company_name.length; i++) {
          expArr.push([]);

          // user id will come here
          expArr[i].push(user_id), expArr[i].push(company_name[i]);
          expArr[i].push(from_date[i]);
          expArr[i].push(to_date[i]);
          expArr[i].push(designation[i]);
        }

        // console.log(company_name.length);
        console.log("experiance array: ", expArr);

        let sql2 = `insert into employee_workex (user_id,company_name,from_date,to_date,designation) values ? `;

        let [result2, index2] = await db.query(sql2, [expArr]);
        console.log("result from work experiance : ", result2);
        return sendResponse(res, 200, "user data inserted in db");
      } catch (error) {
        console.log(error);
        return sendResponse(res, 500, "something went wrong");
      }
    }
  } catch (error) {
    console.log("error in new registration: ", error);
  }
}

// --------------       RESET PASSWORD      ------------
async function resetPassword(req, res) {
  try {
    console.log("inside the reset password....");
    //console.log("password data: ", req.query);
    // console.log("cookie data: ",req.cookies);

    let passSchema = joi.object({
      password: joi.string().min(6),
    });


    //  ----------------------------------------------------------------------------
    //  we will use cookies for storing the data
    // we need user id from here
    // according to that we will store the password
    // let assume id=1;

    // let email_id = 16;
    let user_id = req.user_id;

    let email = req.query.email;

    let password = req.body.password;
    // let user_id=req.cookies.user_id
    let data = req.query.email;
    console.log(data);
    
    email = data.split('/')[0];
    let token = data.split('/')[1].substring(7);
    // console.log(email.split('/'));

    let Decodedemail;
    // console.log(Decodedemail);

    //console.log("email",email);
    
    //console.log("tokhannnnnn",token);

    jwt.verify(token, process.env.SECRET_KEY, (err, decoded) => {
      if (err) {
        console.log("here");

        return sendResponse(res, 400, "Link is expired");
      }
      Decodedemail = decoded.email;
    });
    console.log(Decodedemail);

    if (email == Decodedemail) {
      let password = req.body.password;
      let validatePass = await passSchema.validateAsync({ password });
      console.log("validatePass-------------------:", validatePass);

      console.log("here");

      let query = `update employee_bd set is_employee = 1`;

      //generating the bcrypt password
      const saltRounds = 10;
      const hashPassword = bcrypt.hashSync(password, saltRounds);

      console.log("hash password: ", hashPassword);

      let sql1 = `update  employee_bd set password="${hashPassword}" where email="${email}"`;
      await db.query(query);
      let [result1, index1] = await db.query(sql1);

      console.log(result1);
      return sendResponse(res, 200, "password reset successfully");
    }


  } catch (error) {
    console.log("Error from reset password: ", error);
    return sendResponse(res, 500, error.details[0].message);
  }
}

// --------------       VALIDATION FOR  RESET PASSWORD      --------------------------
// async function resetPassValidation(req, res, next) {
//   console.log("inside the resetPassValidation....");

//   // we need user id from here
//   // according to that we will store the password
//   // let assume id=1;

//   console.log("data: ", req.body);

//   if (req.body.password == req.body.confrm_password) {
//     console.log("password validated...");
//     next();

//   } else {
//     console.log("password does not matched...");
//   }
// }

// -----------          LOGIN       ------------------------

async function validateLogin(req, res) {
  // get data from token or cookies
  // we require user-id and password

  try {
    console.log("data for login validation: ", req.body);
    let userPassword = req.body.password;

    // if(req.body.role){
    //   console.log("inside //////////////////////////////////////////////////////////////////////",req.body.role);
    //   req.role = req.body.role
    // }

    let email_id = req.body.email;
    console.log("id for login: ", email_id);

    let sql = `select * from employee_bd where email="${email_id}" and is_employee = 1`;
    // console.log();

    let [result_, index] = await db.query(sql);
    console.log("result from login validation: ", result_);
    // console.log("user is present in database: ", result_[0].dept);
    // console.log("length of the data: ", result_.length);

    if (result_.length == 1) {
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
        let [result2, index2] = await db.query(sql2);
        console.log(result2);

        if (req.body.role) {
          console.log(
            "inside //////////////////////////////////////////////////////////////////////",
            req.body.role
          );
          req.role = req.body.role;
        }

        let token = jwt.sign(
          {
            user_id: result2[0].user_id,
            email: email_id,
            role: result_[0].dept,
          },
          process.env.SECRET_KEY,
          { expiresIn: "30days" }
        );
        //console.log("this is my token: ", token);

        // let decode=jwt.verify(token,process.env.SECRET_KEY);
        // console.log(decode);

        // setting cookie

        // res.cookie("user_id", result2[0].user_id);
        res.cookie("email_id", req.body.email);
        res.cookie("token", token);
        // res.json("password validated...");

        //console.log("sending response...");
        return sendResponse(res, 200, "login successful", { success: true });
      }
      else {
        console.log("password invalid");
        return sendResponse(res, 400, "invalid credentials", {
          success: false,
        });
      }
    } else {
      console.log("user is not present in database...");

      return sendResponse(res, 400, "invalid credentials", {
        success: false,
      });
    }
  } catch (error) {
    console.log("Error: ", error);
    return sendResponse(res, 500, "something went wrong");
  }
}

// --------------------- logout ----------------------------
async function logOut(req, res) {
  console.log("inside logout...");
  let user_id = req.user_id;
  console.log("this is user id: ", user_id);

  // removing token
  // req.setCookie("token","")
  console.log("before: ", req.cookies);
  res.clearCookie("token");
  res.clearCookie("email_id");
  // res.clearCookie("user_id");
  sendResponse(res, 200, "logout successfull", true);
  res.end();
  // console.log("this is cookie: ",req.cookies);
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

    console.log("cookies: ", req.cookies);

    // user id from cookie
    let user_email = req.cookies.email_id;
    console.log("user email :", user_email);

    // let email_id

    // let sql1 = `select email_id from employee_bd where email="${user_email}"`;
    // let [result1, index1] = await db.query(sql1);
    // console.log("User id :", result1[0].email_id);

    // let email_id = result1[0].email_id;

    // fetching user id from the token
    let tokenDecode = jwt.verify(req.cookies.token, process.env.SECRET_KEY);
    console.log("decoded token: ", tokenDecode);
    // let user_id=tokenDecode.id
    let user_id = req.user_id;
    // let user_id="43";

    let { leave_type, leave_reason, date, half } = req.body;
    console.log("i am req.body from submit leavess...........................", req.body);


    let sql = `insert into employee_leaves(user_id,leave_type,leave_reason,leave_date,is_half) values 
    ("${user_id}","${leave_type}","${leave_reason}","${date}","${half}")`;

    let [result2, index2] = await db.query(sql);
    console.log("data inserted into leave table: ", result2);
    return sendResponse(res, 200, "data inserted into leave table");
  } catch (error) {
    console.log("Error from submit Leave", error);
    return sendResponse(res, 500, "something went wrong");
  }
}
async function validateLeaveDate(req, res, next) {
  console.log("i am inside validateLeaveDate");
  let { leave_type, leave_reason, date, half } = req.body;
  console.log("i am req.body from validateLeaveDate...........................", req.body);
  let todayDate = new Date();

  let selectedDate = new Date(date);

  if (todayDate.getFullYear() == selectedDate.getFullYear() && todayDate.getMonth() == selectedDate.getMonth() && todayDate.getDate() == selectedDate.getDate()) {
    console.log("successs,         today's date");
    next()
  }

  else if (todayDate.getTime() < selectedDate.getTime()) {
    console.log("successs");
    next()
  } else {
    console.log("Invalid Date");
    return sendResponse(res, 500, "Invalid Date")
  }
  console.log(selectedDate.getTime(), "i am from leave form.........................");
}

async function cancelLeave(req, res) {
  try {
    console.log(req.body);
    let query = `update employee_leaves set is_canceled = 1,status = "canceled" where id = ${req.body.data.leave_id}`;
    let [result] = await db.query(query);
    console.log(result);

    return sendResponse(res, 200, "Leave canceled");
  } catch (error) {
    console.log(error);
    return sendResponse(res, 500, "error in cancel leave", error);
  }
}

// --------------------  EXPENSE  FORM --------------------------------
async function submitExpense(req, res) {
  console.log("inside the expense form...");
  console.log("this is expense file: ", req.file);

  try {
    if (!req.file) {
      return sendResponse(res, 500, "Please upload bill file")
    }
    // ----------- FETCHING USER ID -------------
    let user_email = req.cookies.email_id;
    console.log("cookie: ", req.cookies);
    let tokenDecode = jwt.verify(req.cookies.token, process.env.SECRET_KEY);
    console.log(tokenDecode);
    // let user_id=tokenDecode.id

    // let user_id="35";
    let user_id = req.user_id;
    //  --------------------- SETTING FORM DATA -----------------------

    console.log("Data from expense form: ", req.body, req.file);

    let { title, category, description, amount, bill_date, payment_method } =
      req.body;

    // let path = req.file.path.split("/");
    // console.log("new path: ", path);
    // path.shift();
    // let expenseFilePath = path.join("/");
    // console.log("new path: ", expenseFilePath);
    let url = req.file;
    console.log(url);

    let sql2 = `insert into employee_expenses (user_id,title,category,description,amount,bill_date,payment_method,expenseFile) 
    values ("${user_id}","${title}","${category}","${description}","${amount}","${bill_date}","${payment_method}","${url.secure_url}")`;

    let [result2, index2] = await db.query(sql2);

    console.log("data inserted in expense form: ", result2);
    return sendResponse(res, 200, "data inserted expense form");
  } catch (error) {
    console.log("Error in expense form: ", error);
    return sendResponse(res, 500, error.message);
  }
}

async function validateExpenseDate(req, res, next) {
  console.log("i am inside validateExpenseDate......................................");
  let date = req.body.bill_date;
  let bill_date = new Date(date);
  let todayDate = new Date();
  if (todayDate.getFullYear() == bill_date.getFullYear() && todayDate.getMonth() == bill_date.getMonth() && todayDate.getDate() == bill_date.getDate()) {
    console.log("today's date");
    console.log("success");
    next();
  }
  else if (bill_date.getTime() < todayDate.getTime()) {
    next();
  }
  else {
    return sendResponse(res, 500, "Invalid Date");
  }
}

async function cancelExpense(req, res) {
  try {
    console.log(req.body);
    let query = `update employee_expenses set is_canceled = 1,approve_status = "canceled" where id = ${req.body.data.exp_id} `;
    let [result] = await db.query(query);
    console.log(result);

    return sendResponse(res, 200, "Leave canceled");
  } catch (error) {
    console.log(error);
    return sendResponse(res, 500, "error in cancel leave", error);
  }
}

// ----------------     TOKEN VALIDATION    ----------------------------------
async function validateToken(req, res, next) {
  //console.log("inside the validate token: ");

  try {
    let valid = await jwt.verify(req.cookies.token, process.env.SECRET_KEY);
    //console.log(valid);
    req.userId = valid.user_id;
    next();
  } catch (error) {
    //console.log("Error from token validation: ", error.message);

    // res.json("Access Denied...")
    sendResponse(res, 400, error.message);
    // res.redirect('../login');
  }
}

async function validateToken2(req, res, next) {
  //console.log("inside the validate token: ");

  try {
    let valid = await jwt.verify(req.cookies.token, process.env.SECRET_KEY);
    //console.log(valid);
    req.userId = valid.user_id;
    next();
  } catch (error) {
    //console.log("Error from token validation: ", error.message);

    // res.json("Access Denied...")
    // sendResponse(res, 400, error.message);
    res.redirect("../login");
  }
}

//  -------------------------- for uploading file     -------------------
async function handleFile(req, res) {
  console.log("this is my file.. ", req.file);

  // console.log(object);
  try {
    let path = req.file.path.split("/");
    console.log("new path: ", path);
    path.shift();
    let newPath = path.join("/");
    console.log("new path: ", newPath);

    let userId = 34;
    let sql = `update employee_bd set cvFile="${newPath}" where user_id=${userId}`;
    let [result, index] = await db.query(sql);
    console.log(result);
  } catch (error) {
    console.log("Error in storing the file: ", error);
  }
}

async function getFile(req, res) {
  console.log("inside the file ");
  let userId = 34;
  let sql = `select cvFile from employee_bd where user_id=${userId}`;

  let [result, index] = await db.query(sql);
  console.log(result[0]);
  let filePath = result[0].cvFile;
  console.log(filePath);

  res.json(filePath);
}

async function fetchProfileData(req, res, next) {
  try {
    // let email = req.cookies.userId;
    let user_id = req.userId;
    // let user_id=83;
    let company_relations_sql = `SELECT batch,dept,designation,DATE_FORMAT(joining_date, '%d/%m/%Y') AS FormattedJoiningDate, DATE_FORMAT(DATE_ADD(joining_date, INTERVAL 3 MONTH), '%d/%m/%Y') AS ProbationEndDate,team_leader_name FROM employee_bd  WHERE user_id = ${user_id} `;

    let work_duration_sql = `SELECT TIMESTAMPDIFF(YEAR, joining_date  , CURDATE()) AS Years,TIMESTAMPDIFF(MONTH, joining_date , CURDATE()) %12  AS Months,DATEDIFF(CURDATE(), DATE_ADD(joining_date  , INTERVAL TIMESTAMPDIFF(YEAR, joining_date , CURDATE()) YEAR)) AS Days FROM employee_bd WHERE user_id=${user_id}`;

    let basic_info_sql = `SELECT is_employee,bio,fname,lname,emp_id,email,gender,DATE_FORMAT(dob, '%d/%m/%Y') AS FormattedDOB , DATE_FORMAT(dob, '%Y-%m-%d') as editDob ,marital_status,is_employee,allowed_wfh FROM employee_bd  WHERE user_id = ${user_id} `;

    let contact_info_sql = `SELECT * FROM employee_bd WHERE user_id=${user_id}`;

    let document_sql = `SELECT * FROM employee_documents WHERE user_id=${user_id}                
                                                                                    `;
    let social_network_sql = `SELECT * FROM employee_social_network WHERE user_id=${user_id}`;
    const [basic_info, index] = await db.query(basic_info_sql);
    const [company_relations] = await db.query(company_relations_sql);
    const [work_duration] = await db.query(work_duration_sql);
    const [contact_info] = await db.query(contact_info_sql);
    const [document] = await db.query(document_sql);
    const [social_network] = await db.query(social_network_sql);
    // console.log(
    //   basic_info,
    //   company_relations,
    //   work_duration,
    //   contact_info,
    //   document,
    //   social_network
    // );

    // return sendResponse(res, 200, "profile data..",{basic_info:basic_info,company_relations:company_relations,work_duration:work_duration,contact_info:contact_info,document:document,social_network:social_network});
    return sendResponse(res, 200, "profile data..", {
      basic_info,
      company_relations,
      work_duration,
      contact_info,
      document,
      social_network,
    });
  } catch (error) {
    return sendResponse(res, 400, "error in login", error);
  }
}

async function editProfile(req, res) {
  try {
    console.log(
      "inside editttttttttttttttttttttttttttttttttttttttttttt  profile.."
    );
    // console.log(req.files);
    let user_id = req.user_id;
    if (req.fileValidationError) {
      sendResponse(res, 500, req.fileValidationError);
    }
    // let user_id = ;
    const {
      fname,
      lname,
      dob,
      marital_status,
      gender,
      bio,
      address,
      phone,
      emergency_phone,
      emergency_contact_person,
      slack_username,
      facebook_username,
      twitter_username,
      linkedin_username,
      driving_license_number,
      pan_number,
      voterid_number,
      uan_number,
      pf_number,
      esic_number,
      aadhar_password,
      aadhar_number,
      permanent_address,
    } = req.body;
    // console.log(req.files.marksheet_file[0].filename);

    //updating basic info................................................
    let update_basic_info = `UPDATE employee_bd SET fname=?,lname=?,dob=?,marital_status=?,gender=?,bio=? WHERE user_id=${user_id}`;
    await db.query(update_basic_info, [
      fname,
      lname,
      dob,
      marital_status,

      gender,
      bio,
    ]);
    // console.log(`basic info updated`);

    //updating contact info...............................................
    let update_contact_info = `UPDATE employee_bd SET address=?,phone=?,emergency_phone=?,permanent_address=?,emergency_contact_person=? WHERE user_id=${user_id}`;
    await db.query(update_contact_info, [
      address,
      phone,
      emergency_phone,
      permanent_address,
      emergency_contact_person,
    ]);
    console.log(`contact info updated`);

    //updating social network handles........................................
    let social_network_sql = `SELECT * FROM employee_social_network WHERE user_id=${user_id}`;
    const [social_network] = await db.query(social_network_sql);
    if (
      slack_username == "" &&
      facebook_username == "" &&
      twitter_username == "" &&
      linkedin_username == ""
    ) {
      //we have nothing to do.......
    } else {
      if (social_network.length) {
        let update_social_network = `UPDATE employee_social_network SET slack_username=?,facebook_username=?,twitter_username=?,linkedin_username=? WHERE user_id=${user_id}`;
        await db.query(update_social_network, [
          slack_username,
          facebook_username,
          twitter_username,
          linkedin_username,
        ]);
      } else {
        let insert_social_network = `INSERT INTO employee_social_network (user_id,slack_username,facebook_username,twitter_username,linkedin_username) VALUES (?,?,?,?,?)`;
        await db.query(insert_social_network, [
          user_id,
          slack_username,
          facebook_username,
          twitter_username,
          linkedin_username,
        ]);
      }
    }
    // console.log("social updated...");
    // console.log(req.files);
    //updating documents...............................................
    let docxquery = `update employee_documents set aadhar_number = '${req.body.aadhar_number}',driving_license_number='${req.body.driving_license_number}',
    pan_number='${req.body.pan_number}',
    voterid_number='${req.body.voterid_number}' where user_id=${user_id}`;
    let [updatedocxnum] = await db.query(docxquery);
    console.log("filesssssssss", req.files);
    let filesarr = req.files;
    filesarr.forEach(async (file) => {
      if (!file) {
      } else {
        let fieldname = file.fieldname;
        let sql = `update employee_documents set ${fieldname} = '${file.cloudinary.secure_url}' where user_id=${user_id}`;
        // console.log(sql);
        // console.log(object);
        const [docsupdate] = await db.query(sql);
        console.log(docsupdate);
      }
    });
    let documents_sql = `SELECT * FROM employee_documents WHERE user_id=${user_id}`;
    const [documents] = await db.query(documents_sql);
    //   let files = req.files;
    //   // let url = req.files.url
    //   console.log("here are the files",files)
    // // console.log("url",url);
    //   console.log("docs",documents);
    return sendResponse(res, 200, "Profile updated...!!!");
  } catch (error) {
    console.log(error, "error in updating profile ");
    return sendResponse(res, 500, "something went wrong");
  }
}

// async function editProfile(req, res) {
//   try {
//     console.log("inside edit  profile..");
//     let user_id = req.user_id;
//     // let user_id = ;
//     const {
//       fname,
//       lname,
//       dob,
//       marital_status,

//       gender,
//       bio,
//       address,
//       phone,
//       emergency_phone,
//       emergency_contact_person,
//       slack_username,
//       facebook_username,
//       twitter_username,
//       linkedin_username,
//       driving_license_number,
//       pan_number,
//       voterid_number,
//       uan_number,
//       pf_number,
//       esic_number,
//       aadhar_password,
//       permanent_address
//     } = req.body;
//     // console.log(req.files.marksheet_file[0].filename);

//     //updating basic info................................................
//     let update_basic_info = `UPDATE employee_bd SET fname=?,lname=?,dob=?,marital_status=?,gender=?,bio=? WHERE user_id=${user_id}`;
//     await db.query(update_basic_info, [
//       fname,
//       lname,
//       dob,
//       marital_status,

//       gender,
//       bio,
//     ]);
//     console.log(`basic info updated`);

//     //updating contact info...............................................
//     let update_contact_info = `UPDATE employee_bd SET address=?,phone=?,emergency_phone=?,permanent_address=?,emergency_contact_person=? WHERE user_id=${user_id}`;
//     // console.log(
//     //   address,
//     //   phone,
//     //   emergency_phone,
//     //   emergency_contact_person,
//     //   permanent_address
//     // );
//     await db.query(update_contact_info, [
//       address,
//       phone,
//       emergency_phone,
//       emergency_contact_person,
//       permanent_address,
//     ]);
//     console.log(`contact info updated`);

//     //updating social network handles........................................
//     let social_network_sql = `SELECT * FROM employee_social_network WHERE user_id=${user_id}`;
//     const [social_network] = await db.query(social_network_sql);
//     if (
//       slack_username == "" &&
//       facebook_username == "" &&
//       twitter_username == "" &&
//       linkedin_username == ""
//     ) {
//       //we have nothing to do.......
//     } else {
//       if (social_network.length) {
//         let update_social_network = `UPDATE employee_social_network SET slack_username=?,facebook_username=?,twitter_username=?,linkedin_username=? WHERE user_id=${user_id}`;
//         await db.query(update_social_network, [
//           slack_username,
//           facebook_username,
//           twitter_username,
//           linkedin_username,
//         ]);
//       } else {
//         let insert_social_network = `INSERT INTO employee_social_network (user_id,slack_username,facebook_username,twitter_username,linkedin_username) VALUES (?,?,?,?,?)`;
//         await db.query(insert_social_network, [
//           user_id,
//           slack_username,
//           facebook_username,
//           twitter_username,
//           linkedin_username,
//         ]);
//       }
//     }
//     console.log("social updated...");
//     // console.log(req.files);
//     //updating documents...............................................

//     let documents_sql = `SELECT * FROM employee_documents WHERE user_id=${user_id}`;
//     const [documents] = await db.query(documents_sql);
//     // console.log(documents,"documents.......");
//     if (
//       driving_license_number == "" &&
//       pan_number == "" &&
//       voterid_number == "" &&
//       uan_number == "" &&
//       pf_number == "" &&
//       esic_number == "" &&
//       aadhar_password == "" &&
//       driving_license_file == "" &&
//       pan_file == "" &&
//       aadhar_file == "" &&
//       voter_id_file == "" &&
//       school_leaving_file == "" &&
//       marksheet_file == ""
//     ) {
//       //nothing to do
//     } else {

//       // all fields are required from user side
//       // send other fields in hidden

//       // if (documents.length) {
//         let update_document_sql = `UPDATE employee_documents SET driving_license_number=?,pan_number=?,voterid_number=?,uan_number=?,pf_number=?,esic_number=?,aadhar_password=?,driving_license_file=?,pan_file=?,aadhar_file=?,voter_id_file=?,school_leaving_file=?,marksheet_file=? WHERE user_id=${user_id}`;
//         console.log(update_document_sql);
//         // await db.query(update_document_sql, [
//         //   driving_license_number,
//         //   pan_number,
//         //   voterid_number,
//         //   uan_number,
//         //   pf_number,
//         //   esic_number,
//         //   aadhar_password,
//         //   req.files.driving_license_file[0].filename,
//         //   req.files.pan_file[0].filename,
//         //   req.files.aadhar_file[0].filename,
//         //   req.files.voter_id_file[0].filename,
//         //   req.files.school_leaving_file[0].filename,
//         //   req.files.marksheet_file[0].filename,

//         // ]);
//       //   console.log(`documents updated`);
//       // } else {
//       //   dl_file = req.files.driving_license_file[0].path;
//       // }
//       if (req.files.dl_file == undefined) {
//         dl_file = documents[0].dl_file;
//       } else {
//         dl_file = req.files.dl_file[0].path;
//       }
//       console.log("panfile : ", pan_file);
//       console.log("dilufile : ", dl_file);
//       ///////////////////////////////////////////////////////////////////////////
//       if (req.files.pan_file == undefined) {
//         pan_file = documents[0].pan_file;
//       } else {
//         pan_file = req.files.pan_file[0].path;
//       }
//       console.log("panfile : ", pan_file);
//       //////////////////////////////////////////////////////////////
//       if (req.files.aadhar_file == undefined) {
//         aadhar_file = documents[0].aadhar_file;
//       } else {
//         aadhar_file = req.files.aadhar_file[0].path;
//       }
//       console.log("aadhar_file : ", aadhar_file);
//       ////////////////////////////////////////////////////////////////////////
//       if (req.files.voter_id_file == undefined) {
//         voter_id_file = documents[0].voter_id_file;
//       } else {
//         voter_id_file = req.files.voter_id_file[0].path;
//       }
//       console.log("voter_id_file : ", voter_id_file);
//       ////////////////////////////////////////////////////////////////////
//       if (req.files.school_leaving_file == undefined) {
//         school_leaving_file = documents[0].school_leaving_file;
//       } else {
//         school_leaving_file = req.files.school_leaving_file[0].path;
//       }
//       console.log("school_leaving_file : ", school_leaving_file);
//       ///////////////////////////////////////////////////////////////////////////

//       if (req.files.marksheet_file == undefined) {
//         marksheet_file = documents[0].marksheet_file;
//       } else {
//         marksheet_file = req.files.marksheet_file[0].path;
//       }
//       console.log("marksheet_file : ", marksheet_file);

//       ///////////////////////////////////////////////////////////////////////////

//       if (req.files.profile_pic == undefined) {
//         profile_pic = documents[0].profile_pic;
//       } else {
//         profile_pic = req.files.profile_pic[0].path;
//       }
//       console.log("profile_pic : ", profile_pic);

//       await db.query(update_document_sql, [
//         driving_license_number,
//         pan_number,
//         voterid_number,
//         uan_number,
//         pf_number,
//         esic_number,
//         aadhar_password,
//         // req.files.profile_pic[0].path,
//         dl_file,
//         pan_file,
//         aadhar_file,
//         voter_id_file,
//         school_leaving_file,
//         marksheet_file,
//         aadhar_number,
//         profile_pic,
//       ]);
//       console.log(`documents updated`);
//       // } else {
//       //   let insert_document_sql = `INSERT INTO employee_documents (user_id,driving_license_number,pan_number,voterid_number,uan_number,pf_number,esic_number,aadhar_password,driving_license_file,pan_file,aadhar_file,voter_id_file,school_leaving_file,marksheet_file) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`;
//       //   await db.query(insert_document_sql, [
//       //     user_id,
//       //     driving_license_number,
//       //     pan_number,
//       //     voterid_number,
//       //     uan_number,
//       //     pf_number,
//       //     esic_number,
//       //     aadhar_password,
//       //     req.files.driving_license_file[0].filename,
//       //     req.files.pan_file[0].filename,
//       //     req.files.aadhar_file[0].filename,
//       //     req.files.voter_id_file[0].filename,
//       //     req.files.school_leaving_file[0].filename,
//       //     req.files.marksheet_file[0].filename,
//       //   ]);
//       //   console.log(`documents inserted`);
//       // }
//     }

//     return sendResponse(res, 200, "profile info updated ");
//   } catch (error) {
//     console.log(error, "error in updating profile ");
//     return sendResponse(res, 500, "something went wrong");
//   }
// }

function setDataFromMidl(req, res, next) {
  console.log("setDataFromMidl");
  arr = ["1", "2"];
  req.list = arr
  next();
}

async function changePassword(req, res) {
  console.log("inside change password..");
  // console.log("list set:",req.list);
  try {

    let user_id = req.user_id;
    console.log("user: ", user_id);

    console.log("change password body: ", req.body);

    let { oldPassword, newPassword, confirmPassword } = req.body;

    let passSchema = joi.object({
      newPassword: joi.string().min(6),
      confirmPassword: joi.string().min(6),
    });

    let validatePassword = await passSchema.validateAsync({
      newPassword,
      confirmPassword,
    });
    console.log("validatePass-------------------:  ", validatePassword);

    let sql = `select password from employee_bd where user_id=${user_id}`;
    let [result, index] = await db.query(sql);
    console.log("result :", result);
    let dbPass = result[0].password;

    let validatePass = await bcrypt.compare(oldPassword, dbPass);
    console.log("validation :", validatePass);

    if (validatePass == true) {
      console.log("password matched");

      if (newPassword == confirmPassword) {
        console.log("success");

        const saltRounds = 10;
        const hashPassword = bcrypt.hashSync(newPassword, saltRounds);
        let sql2 = `update employee_bd set password="${hashPassword}" where user_id=${user_id}`;
        let [result, index] = await db.query(sql2);
        console.log("password changed successfully");
        sendResponse(res, 200, "password changed successfully");
      } else {
        console.log(" new password and confirm password doesn't match");
        sendResponse(
          res,
          400,
          "new password and confirm password doesn't match"
        );
      }
    }
     else {
      console.log("password mismatched");
      sendResponse(res, 400, "invalid old password");
    }
  } catch (error) {
    console.log("error from change password: ", error);
    sendResponse(res, 400, error.details[0].message);
  }
}

async function removeFile(req, res) {
  try {
    // /home/hiren/HRMS_3Apr/public/uploads/userundefined_aadhar_file_Fri Apr 04 2025 10:38:29 GMT+0530 (India Standard Time).pdf

    let user_id = req.user_id;
    // let user_id = 6;

    // console.log(req.body);

    let file_name = req.body.data.doc_name;
    // console.log("file: ", file_name);
    let get_doc_name_sql = `SELECT ${file_name} FROM employee_documents WHERE user_id = ${user_id}`;
    // console.log(get_doc_name_sql);

    const [doc_name] = await db.query(get_doc_name_sql);
    // console.log("document name: ", doc_name[0]);

    // -----------------------------------------------------------------
    var join = require("path").join;
    let userObj = doc_name[0];
    // console.log(userObj);

    let dbkeys = [
      "driving_license_file",
      "pan_file",
      "aadhar_file",
      "voter_id_file",
      "school_leaving_file",
      "marksheet_file",
      "profile_pic",
    ];

    let myKey = Object.keys(userObj);

    console.log("given userObj: ", userObj);

    dbkeys.forEach(async (key) => {
      if (myKey.includes(key)) {
        var fpath = join("public", "uploads", `${userObj[key]}`);
        console.log("file path for delete:", fpath);

        fs.unlink(fpath, (err) => {
          if (err) {
            console.log(`error in deleting document using fs module`, err);
          } else {
            console.log(`document has been succesfully from the device`);
          }
        });
      }
    });

    let delete_sql = `UPDATE employee_documents SET ${file_name} = "-" WHERE user_id = ${user_id}`;
    const [result] = await db.query(delete_sql);
    console.log(`file deleted from data base`);
    sendResponse(res, 200, "file deleted from data base");
  } catch (error) {
    console.log("error from remove file:", error);
    sendResponse(res, 500, `error from remove file: ${error}`);
  }
}

// ----------------------  LISTING OF LEAVE -----------------------------

async function getLeaves(req, res) {
  console.log("get all lives ");
  try {
    let user_id = req.user_id;
    // let user_id=1;
    console.log("user id for leaves: ", user_id);
    // let sql = `select * from employee_leaves where user_id='${user_id}' `;
    let sql = `select * ,DATE_FORMAT(leave_date, '%Y-%m-%d') AS newLeave_date from employee_leaves where user_id='${user_id}' order by id desc`;

    let [result, index] = await db.query(sql);
    // let x = new Date(result[result.length-1].newLeave_date).getDate()
    // console.log(" employee leaves:", result,x);

    if (result.length == 0) {
      return sendResponse(res, 200, "No Record Found");
    }
    return sendResponse(res, 200, "leaves", result);
  } catch (error) {
    return sendResponse(res, 500, "Internal Server Error", error);
  }
}

async function getExpense(req, res) {
  console.log("inside the get expense...");
  try {
    let user_id = req.user_id;
    // console.log(user_id);
    let sql = `select * ,DATE_FORMAT(bill_date, '%Y-%m-%d') AS newExpense_date from employee_expenses where user_id=${user_id} order by id desc`;
    let [result, index] = await db.query(sql);
    console.log(" employee expenses:", result);

    if (result.length == 0) {
      return sendResponse(res, 200, "No Record Found");
    }
    return sendResponse(res, 200, "Expenses", result);
  } catch (error) {
    return sendResponse(res, 500, "Internal Server Error", error);
  }
}

//-----------------------Listing of Attendance list - HR---------------------------------------------
async function getAttendance(req, res) {
  console.log("get attendance");

  var today = new Date();
  var dd = String(today.getDate()).padStart(2, "0");
  var mm = String(today.getMonth() + 1).padStart(2, "0"); //January is 0!
  var yyyy = today.getFullYear();

  today = yyyy + "-" + mm + "-" + dd;

  console.log(today);

  var yesterday = new Date(Date.now() - 1);
  // console.log(yesterday);
  let string = String(yesterday);
  // console.log('safdgghjjk.........................................................', string);
  // console.log(string);

  var Ytoday = new Date();
  var yesterday = new Date(Ytoday);
  console.log('afesjh;sdfjhasd', Ytoday.getDay());

  if (Ytoday.getDay() == 1) {
    yesterday.setDate(Ytoday.getDate() - 3);
  } else {
    yesterday.setDate(Ytoday.getDate() - 1);
  }
  // console.log("Original Date : ",yesterday);

  var month = String(Ytoday.getMonth() + 1).padStart(2, "0");

  yesterday = yesterday.getFullYear() + "-" + month + "-" + yesterday.getDate();

  let sql0 = `select Date_Format(date, '%Y-%m-%d') as date from holidays`;
  let [holidays] = await db.query(sql0);
  console.log(holidays);

  // let prev_working_date;

  holidays.forEach((item) => {
    // console.log(item.date);
    if (yesterday == item.date) {
      console.log("................................",yesterday);
      
      const prev_working_day = parseInt(yesterday.slice(-2)) - 1;

      yesterday = `${yesterday.substr(0, 7)}-${prev_working_day}`;
    }
  });

  yesterday = yesterday;

  const yesterday1 = new Date(yesterday);
  console.log(
    "heloooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo",
    yesterday1.getDay()
  );

  if (yesterday1.getDay() == 0) {
    yesterday1.setDate(yesterday1.getDate() - 2);
    const month = String(yesterday1.getMonth() + 1).padStart(2, "0");

    yesterday =
      yesterday1.getFullYear() + "-" + month + "-" + yesterday1.getDate();
  } else if (yesterday1.getDay() == 6) {
    yesterday1.setDate(yesterday1.getDate() - 1);
    const month = String(yesterday1.getMonth() + 1).padStart(2, "0");

    yesterday =
      yesterday1.getFullYear() + "-" + month + "-" + yesterday1.getDate();
  }

  console.log("Modify Date : ", yesterday);
 

  // ------------------------   for checkin  -------------------------------------------------

  let sql1 = `SELECT employee_bd.emp_id, employee_bd.fname,employee_bd.lname, DATE_FORMAT(employee_checkin.checkin_time, '%Y-%m-%d') AS            checkin_date,employee_checkin.checkin_time 
            FROM employee_bd
            INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
            WHERE DATE(employee_checkin.checkin_time) = Date(now()); `;

  let [checkInResult, index1] = await db.query(sql1);
  console.log("checkin:  ", checkInResult);

  // ----------------------------------------------------------   for leave      -----------------------------------

  let sql21 = `select distinct(user_id) from employee_leaves WHERE (DATE(leave_date) = Date(now())) and status = 'approved'`;
  let [Rsql21, index21] = await db.query(sql21);
  // console.log("leaveResult--------------------------:  ", Rsql21);

  var leave_arr = [];

  for (i = 0; i < Rsql21.length; i++) {
    // console.log('helllllooooooooooo');

    let sql22 = `select employee_bd.fname,employee_bd.lname,employee_bd.emp_id,DATE_FORMAT(employee_checkin.checkout_time, '%Y-%m-%d') AS checkout_date,employee_checkin.checkout_time
                from employee_checkin
                inner join employee_bd ON employee_bd.user_id=employee_checkin.user_id 
                WHERE employee_checkin.user_id='${Rsql21[i].user_id}' order by checkout_date desc limit 1;`;

    let [Rsql22, index22] = await db.query(sql22);
    console.log("leaveResult of 22 :  ", Rsql22[0]);
    leave_arr.push(Rsql22[0]);
  }

  // console.log("this is final leave array: ", leave_arr);
  // ----------------------------------------------------------   for forgot checkin      -----------------------------------

  let sql = `select * from employee_bd where is_employee='1'`;
  let [bdResult, index] = await db.query(sql);
  // console.log(" this is my result: ", bdResult);

  let forgetCheckin = [];
  for (i = 0; i < bdResult.length; i++) {
    let sql31 = `select * from employee_leaves where user_id='${bdResult[i].user_id}' and date(leave_date) = '${today}'`;
    // current date
    let [rsql31, index31] = await db.query(sql31);

    let sql32 = `select * from employee_checkin where user_id="${bdResult[i].user_id}" and date(checkin_time)='${today}'`;
    // current date
    let [rsql32, index32] = await db.query(sql32);

    if (rsql31.length == 0 && rsql32.length == 0) {
      console.log("inside...");
      let sql33 = `SELECT employee_bd.emp_id, employee_bd.fname,employee_bd.lname,DATE_FORMAT(employee_checkin.checkout_time, '%Y-%m-%d') AS   checkout_date ,employee_checkin.checkout_time
                      FROM employee_bd
                    INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
                    WHERE employee_bd.user_id = '${bdResult[i].user_id}' order by checkout_date desc limit 1`;

      // yesterday

      let [rsql33, index33] = await db.query(sql33);
      console.log("forgetCheckin  ------ :  ", rsql33[0]);
      forgetCheckin.push(rsql33[0]);
    }
  }

  // console.log("final forget checkin result array: ", forgetCheckin);

  return sendResponse(res, 200, "data fetched", {
    checkInResult,
    leave_arr,
    forgetCheckin,
  });
}

function homePage(req, res) {
  res.render("Candidate_form");
}

function loginPage(req, res) {
  console.log(req.body);
  res.render("LoginPage");
}

function setPassword(req, res) {
  res.render("SetPassword");
}
function ForgotPassPage(req, res) {
  res.render("ForgotPasswword");
}
function submitdata(req, res) {
  console.log(req.body, req.file);
  res.json("hello");
}

function loginuser(req, res) {
  console.log(req.body);
  res.json("halooooooo");
}

function setPASS(req, res) {
  console.log(req.body);
  res.json("helllloooo");
}

async function removeProfilePic(req, res) {
  try {
    let user_id = req.user_id;
    let remove_profile_pic_sql = `UPDATE employee_documents SET profile_pic="" WHERE user_id=${user_id}`;
    await db.query(remove_profile_pic_sql);
    sendResponse(res, 200, "profile pic deleted");
  } catch (error) {
    console.log(error, "error from removeprofile pic api");
    sendResponse(res, 500, error);
  }
}

module.exports = {
  ForgotPassPage,
  cancelExpense,
  cancelLeave,
  newRegistration,
  homePage,
  validateUserData,
  resetPassword,

  validateLogin,
  getCookie,
  submitLeave,
  submitExpense,
  handleFile,
  getFile,
  validateToken,
  validateToken2,
  fetchProfileData,
  editProfile,
  removeProfilePic,
  setDataFromMidl,

  logOut,
  changePassword,
  removeFile,
  getLeaves,
  getExpense,
  getAttendance,

  loginPage,
  setPASS,
  loginuser,
  setPassword,
  submitdata,
  validateLeaveDate,
  validateExpenseDate,
};
