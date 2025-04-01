const { db } = require("../config/db");
const { sendResponse } = require("../helper/generalResponse");
const { registrationSchema } = require("../middleware/registrationSchema");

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
      }
      else{
        sendResponse(res,500,"education fields are not in same length")
      }

  } catch (error) {
    console.log("error in registration validation", error);
    console.log("error in registration validation", error.details[0].message);
     sendResponse(res, 500, error.details[0].message);
  }
}

async function insertEmpDetails(req, res, next) {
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
  try {
    let inset_bd_sql = `INSERT INTO employee_bd (fname,lname,email,gender,address,state,city,phone,emergency_phone,dob,zip_code,expt_ctc,marital_status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`;
    const [result] = await db.query(inset_bd_sql, [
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
    console.log(`bd details inserted in db`);
    console.log(result.insertId);
    let user_id = result.insertId;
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
    // }
    
    // console.log(index);
  } catch (error) {
    console.log(error);
     sendResponse(res, 500, "Something went wrong");
  }
}


async function fetchEmployeeDetails(req,res,next){
  let id =1;
}
module.exports = { validateUserData, insertEmpDetails };