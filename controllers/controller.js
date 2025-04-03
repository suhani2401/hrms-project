// exports.homePage = (req,res)=>{
//     res.send("hello...")
// }

const db = require("../config/db");
const { sendResponse } = require("../helper/generalResponse");
// const { registrationSchema } = require("../middleware/joiSchema");
// registrationSchema
const bcrypt = require("bcrypt");
const { registrationSchema } = require("../middleware/registrationSchema");

function homePage(req, res) {
  res.send("hello");
}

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
      sendResponse(res, 200, "Validation Successfull");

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

  // console.log(fname);
  // console.log(dob);
  try {
    // let response=await registrationSchema.validateAsync(fname, lname, email, gender, address, state, city, phone, emergency_phone, dob, zip_code, expt_ctc, marital_status)

    // console.log("response from joi: ",response);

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
      marital_status,
    ]);

    console.log("result from employee basic details : ", result1);

    // -----------   data insertion for education-------------
    let user_id = result1.insertId;
    let insert_edu_details_sql = `INSERT INTO employee_qualification ( user_id, qualification, board, passing_year, percentage) VALUES (?,?,?,?,?)`;
    let qualificationLength = qualification.length;
    // if (
    //   qualificationLength === board.length &&
    //   qualificationLength === passing_year.length &&
    //   percentage.length === qualificationLength
    // ) {
    for (i = 0; i < qualificationLength; i++) {
      const [result2] = await db.query(insert_edu_details_sql, [
        user_id,
        qualification[i],
        board[i],
        passing_year[i],
        percentage[i],
      ]);
    }
    console.log(`data inserted in education details`);
    //    console.log("index: ",index);

    // -----------   data insertion for user experiance -------------

    let expArr = [];

    for (i = 0; i < req.body.company_name.length; i++) {
      expArr.push([]);

      // user id will come here
      expArr[i].push(req.body.company_name[i]);
      expArr[i].push(req.body.from[i]);
      expArr[i].push(req.body.to[i]);
      expArr[i].push(req.body.designation[i]);
    }

    console.log("experiance array: ", expArr);

    let sql2 = `insert into employee_workex (company_name,from_date,to_date,designation) values ? `;

    let [result2, index2] = await db.query(sql2, [expArr]);
    console.log("result from work experiance : ", result2);
    return sendResponse(res, 200, "user data inserted in db");
  } catch (error) {
    console.log(error);
    return sendResponse(res, 500, "something went wrong");
  }
}

// --------------       RESET PASSWORD ------------
async function resetPassword(req, res) {
  try {
    console.log("inside the reset password....");
    console.log("password data: ", req.body);

    //  ----------------------------------------------------------------------------
    //  we will use cookies for storing the data
    // we need user id from here
    // according to that we will store the password
    // let assume id=1;

    let user_id = 16;

    let password = req.body.password;

    //generating the bcrypt password
    const saltRounds = 10;
    const hashPassword = bcrypt.hashSync(password, saltRounds);

    console.log("hash password: ", hashPassword);

    let sql1 = `update  employee_bd set password="${hashPassword}" where user_id="${user_id}"`;

    let [result1, index1] = await db.query(sql1);

    console.log(result1);
    return sendResponse(res, 200, "password resent successfully");
  } catch (error) {
    console.log("Error from reset password: ", error);
    return sendResponse(res, 500, "something went wrong");
  }
}

// --------------       VALIDATION FOR  RESET PASSWORD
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

// -----------          LOGIN ------------------------
async function validateLogin(req, res) {
  // get data from token or cookies
  // we require user-id and password

  try {
    console.log("data for login validation: ", req.body);
    let userPassword = req.body.password;

    let user_id = req.body.user_id;
    console.log("id for login: ", user_id);

    let sql = `select * from employee_bd where email="${user_id}"`;
    // console.log();

    let [result, index] = await db.query(sql);
    // console.log("result from login validation: ",index);
    console.log("user is present in database: ", result);
    console.log("length of the data: ", result.length);

    if (result.length == 1) {
      let sql1 = `select password from employee_bd where email="${user_id}"`;

      let [result, index] = await db.query(sql1);

      let dbPass = result[0].password;
      console.log(dbPass);

      let validatePass = await bcrypt.compare(userPassword, dbPass);
      console.log("result from password validation: ", validatePass);

      if (validatePass) {
        console.log("password validated: ", validatePass);

        // setting cookie
        res.cookie("user_id", req.body.user_id);
        // res.json("password validated...");
        return sendResponse(res, 200, "login successful");
      } else {
        console.log("password invalid");
        // res.json("Invalid credentials");
        return sendResponse(res, 500, "invalid credentials");
      }
    }
  } catch (error) {
    console.log("Error: ", error);
    return sendResponse(res, 500, "something went wrong");
  }
}

// -----------------    CHECKING COOKIE   ----------------------------
async function getCookie(req, res) {
  console.log("fetching cookie data: ");
  console.log(req.cookies);
  let email = req.cookies.user_id;
  console.log("email of the user: ", email);
  // res.clearCookie('fname');

  // res.cookie("fname",data.fname)
}

// --------------------- LEAVE FORM ------------------------------------
async function submitLeave(req, res) {
  try {
    console.log("data of leave application : ", req.body);

    // user id from cookie
    let user_email = req.cookies.user_id;
    console.log("user email :", user_email);

    // let user_id

    let sql1 = `select user_id from employee_bd where email="${user_email}"`;
    let [result1, index1] = await db.query(sql1);
    console.log("User id :", result1[0].user_id);

    let user_id = result1[0].user_id;

    let { leave_type, leave_reason, start_date, end_date, status } = req.body;

    let sql = `insert into employee_leaves(user_id,leave_type,leave_reason,start_date,end_date,status) values 
    ("${user_id}","${leave_type}","${leave_reason}","${start_date}","${end_date}","${status}")`;

    let [result2, index2] = await db.query(sql);
    console.log("data inserted into leave table: ", result2);
    return sendResponse(res, 200, "data inserted into leave table");
  } catch (error) {
    console.log("Error from submit Leave", error);
    return sendResponse(res, 500, "something went wrong");
  }
}

// --------------------  EXPENSE  FORM --------------------------------
async function submitExpense(req, res) {
  console.log("inside the expense form...");

  try {
    // ----------- FETCHING USER ID -------------
    let user_email = req.cookies.userId;

    let sql1 = `select user_id from employee_bd where email="${user_email}"`;
    let [result1, index1] = await db.query(sql1);
    console.log("User id :", result1[0].user_id);

    let user_id = result1[0].user_id;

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

    let sql2 = `insert into employee_expenses (user_id,title,category,description,amount,bill_date,payment_method,approve_status) 
    values ("${user_id}","${title}","${category}","${description}","${amount}","${bill_date}","${payment_method}","${approve_status}")`;

    let [result2, index2] = await db.query(sql2);

    console.log("data inserted expense form: ", result2);
    return sendResponse(res, 200, "data inserted expense form");
  } catch (error) {
    console.log("Error in expense form: ", error);
    return sendResponse(res, 500, "something went wrong");
  }
}

// --------------------  PROFILE PAGE  --------------------------------
async function fetchProfileData(req, res, next) {
  let email = req.cookies.userId;
  let company_relations_sql = `SELECT dept,designation,DATE_FORMAT(joining_date, '%d/%m/%Y') AS FormattedJoiningDate, DATE_FORMAT(DATE_ADD(joining_date, INTERVAL 3 MONTH), '%d/%m/%Y') AS ProbationEndDate,team_leader_name FROM employee_bd  WHERE user_id = 1 `;
  let work_duration_sql = `SELECT TIMESTAMPDIFF(YEAR, dob, CURDATE()) AS Years,TIMESTAMPDIFF(MONTH, dob, CURDATE()) %12  AS Months,DATEDIFF(CURDATE(), DATE_ADD(dob, INTERVAL TIMESTAMPDIFF(YEAR, dob, CURDATE()) YEAR)) AS Days FROM employee_bd WHERE user_id=1`;
  let basic_info_sql = `SELECT fname,lname,emp_id,email,gender,DATE_FORMAT(dob, '%d/%m/%Y') AS FormattedDOB,marital_status,is_employee,allowed_wfh FROM employee_bd  WHERE user_id = 1 `;
  let contact_info_sql = `SELECT phone,emergency_phone,emergency_contact_person,address ,permanent_address FROM employee_bd WHERE user_id=1`;
  let document_sql = `SELECT * FROM employee_documents WHERE user_id=2                                                                                                  `;
  let social_network_sql = `SELECT * FROM employee_social_network WHERE user_id=1`;
  const [basic_info, index] = await db.query(basic_info_sql);
  const [company_relations] = await db.query(company_relations_sql);
  const [work_duration] = await db.query(work_duration_sql);
  const [contact_info] = await db.query(contact_info_sql);
  const [document] = await db.query(document_sql);
  const [social_network] = await db.query(social_network_sql);
  console.log(
    basic_info,
    company_relations,
    work_duration,
    contact_info,
    document,
    social_network
  );
}

function file(req, res) {
  return sendResponse(res, 500, "hello");
}

async function editProfile(req, res) {
  try {
    let user_id = req.cookies.user_id;
    const {
      fname,
      lname,
      dob,
      marital_status,
      email,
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
      driving_license_file,
      pan_file,
      aadhar_file,
      voter_id_file,
      school_leaving_file,
      marksheet_file,
    } = req.body;

    //updating basic info................................................
    let update_basic_info = `UPDATE employee_bd SET fname=?,lname=?,dob=?,marital_status=?,email=?,gender=?,bio=? WHERE user_id=2`;
    await db.query(update_basic_info, [
      fname,
      lname,
      dob,
      marital_status,
      email,
      gender,
      bio,
    ]);
    console.log(`basic info updated`);

    //updating contact info...............................................
    let update_contact_info = `UPDATE employee_bd SET address=?,phone=?,emergency_phone=?,emergency_contact_person=? WHERE user_id=2`;
    await db.query(update_contact_info, [
      address,
      phone,
      emergency_phone,
      emergency_contact_person,
    ]);
    console.log(`contact info updated`);

    //updating social network handles........................................
    let social_network_sql = `SELECT * FROM employee_social_network WHERE user_id=1`;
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
        let update_social_network = `UPDATE employee_social_network SET slack_username=?,facebook_username=?,twitter_username=?,linkedin_username=? WHERE user_id=1`;
        await db.query(update_social_network, [
          slack_username,
          facebook_username,
          twitter_username,
          linkedin_username,
        ]);
      } else {
        let insert_social_network = `INSERT INTO employee_social_network (slack_username,facebook_username,twitter_username,linkedin_username) VALUES (?,?,?,?)`;
        await db.query(insert_social_network, [
          slack_username,
          facebook_username,
          twitter_username,
          linkedin_username,
        ]);
      }
    }

    //updating documents...............................................

    let documents_sql = `SELECT * FROM employee_documents WHERE user_id=1`;
    const [documents] = await db.query(documents_sql);
    if (
      driving_license_number == "" &&
      pan_number == "" &&
      voterid_number == "" &&
      uan_number == "" &&
      pf_number == "" &&
      esic_number == "" &&
      aadhar_password == "" &&
      driving_license_file == "" &&
      pan_file == "" &&
      aadhar_file == "" &&
      voter_id_file == "" &&
      school_leaving_file == "" &&
      marksheet_file == ""
    ) {
      //nothing to do
    } else {
      if (documents.length) {
        let update_document_sql = `UPDATE employee_documents SET driving_license_number=?,pan_number=?,voterid_number=?,uan_number=?,pf_number=?,esic_number=?,aadhar_password=?,driving_license_file=?,pan_file=?,aadhar_file=?,voter_id_file=?,school_leaving_file=?,marksheet_file=? WHERE user_id=1`;
        await db.query(update_document_sql, [
          driving_license_number,
          pan_number,
          voterid_number,
          uan_number,
          pf_number,
          esic_number,
          aadhar_password,
          driving_license_file,
          pan_file,
          aadhar_file,
          voter_id_file,
          school_leaving_file,
          marksheet_file,
        ]);
        console.log(`documents updated`);
      } else {
        let insert_document_sql = `INSERT INTO employee_documents (driving_license_number,pan_number,voterid_number,uan_number,pf_number,esic_number,aadhar_password,driving_license_file,pan_file,aadhar_file,voter_id_file,school_leaving_file,marksheet_file) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`;
        await db.query(insert_document_sql, [
          driving_license_number,
          pan_number,
          voterid_number,
          uan_number,
          pf_number,
          esic_number,
          aadhar_password,
          driving_license_file,
          pan_file,
          aadhar_file,
          voter_id_file,
          school_leaving_file,
          marksheet_file,
        ]);
        console.log(`documents inserted`);
      }
    }

    return sendResponse(res, 200, "profile info updated ");
  } catch (error) {
    console.log(error, "error in updating profile ");
    return sendResponse(res, 500, "something went wrong");
  }
}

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
  fetchProfileData,
  file,
  editProfile,
};
