const db = require("../../config/db");
const { sendResponse } = require("../../helper/sendResponse");
// const { sendMail } = require("../../config/mailer");
const sendMail = require("../nodemailer");

const listData = async (req, res) => {
  try {
    console.log("hr list");

    let getDataQuery = `select * from employee_bd where is_employee is null order by user_id desc`;

    let [result, index] = await db.query(getDataQuery);

    // console.log(result);
    sendResponse(res, 200, "list data of pending state", result);
  } catch (error) {
    // console.log(error);

    sendResponse(res, 500, "list data not retreived", error);
  }
};

//onboarded employees
const listEmployee = async (req, res) => {
  try {
    console.log("hr list");

    let getDataQuery = `select * from employee_bd where is_employee = 1 order by user_id desc`;

    let [result, index] = await db.query(getDataQuery);

    // console.log(result);
    sendResponse(res, 200, "list data of pending state", result);
  } catch (error) {
    // console.log(error);

    sendResponse(res, 500, "list data not retreived", error);
  }
};

const permissionEdit = async (req, res) => {
  try {
    console.log(req.body);

    const batch_time = (req.body.batch_time == "--Select Batch--") ? null : req.body.batch_time;
    console.log(batch_time);

    let allowed_wfh = '';
    if (req.body.WFH_allow == 'No') { allowed_wfh = 0 }
    else if (req.body.WFH_allow == 'Yes') { allowed_wfh = 1 }
    else { allowed_wfh = null }
    console.log(allowed_wfh);
    
    let UpdatePermissionQuery = `update employee_bd set batch = '${batch_time}', allowed_wfh = ${allowed_wfh} where email = '${req.body.email}'`;

    let [result, index] = await db.query(UpdatePermissionQuery);

    // console.log(result);
    sendResponse(res, 200, "list data of pending state", result);
  } catch (error) {
    // console.log(error);

    sendResponse(res, 500, "list data not retreived", error);
  }
}

// search filter with name 


const onReject = async (req, res) => {
  try {
    let user_id = req.body.user_id;
    console.log(req.body);
    let query = `update employee_bd set is_employee=0 where user_id=${user_id}`
    let [result, index] = await db.query(query);
    sendMail(
      `${req.body.email}`,
      "rejection mail",
      `<h1>Hello</h1>`
    );
    sendResponse(res, 200, "on rejection updated & mail", result);

    // console.log(result);
  } catch (error) {
    // console.log(error);
    sendResponse(res, 500, "on rejection error", error);

  }

}

const onboardForm = async (req, res) => {
  // res.render('')
};

const updateOnboard = async (req, res) => {
  // console.log("here");

  
  let user_id = req.body.user_id;
  let data = req.body;
  console.log(req.body);
  console.log(user_id);
  try {

    let updateQuery = `update employee_bd set dept='${data.department}',designation='${data.designation}',given_ctc='${data.given_ctc}',joining_date='${data.joining}', is_employee=1 where user_id = '${user_id}'`;
    let [result, index] = await db.query(updateQuery);
    
    let insertDocs = `insert into employee_documents(user_id)  values(${req.body.user_id})` ;
    await db.query(insertDocs);
    let employee_social_network = `insert into employee_social_network (user_id) values(${req.body.user_id})` ;
    await db.query(employee_social_network);

    let curr_date = new Date();
    //    console.log(curr_date.getFullYear());
    let count = `select count(*) as cnt,dept from employee_bd group by dept`;
    let [result2, index2] = await db.query(count);
    //   console.log(result2);
    let emp_str = "";
    result2.forEach((ele) => {
      if (ele.dept == data.department) {
        let cnt = ele.cnt;
        //   cnt++;
        emp_str = `${curr_date.getFullYear()}${data.department}${cnt}`;
        console.log(emp_str);
      }
    });

    let updateQuery2 = `update employee_bd set emp_id='${emp_str}' where user_id=${user_id}`;
    let [updateRes, index3] = await db.query(updateQuery2);

    console.log(updateRes);
    let link = "192.168.22.138:3000/set-password";
    sendMail(
      `${req.body.email}`,
      "Hello, Congratulations  for selection",
      `<h1>Welcome to the team click here to set Password<a href='http://${link}/?email=${req.body.email}'>
        <p>set paswword here</p>
      ${link}</a></h1>`
    );
    sendResponse(res, 200, "on board update", {
      result1: result2,
      result2: updateRes
    });


  } catch (error) {
    console.log(error);
    console.log("here");
    
    //   res.status(200).json(sendResponse(result, "successfully data updated"));
    sendResponse(res, 500, "on board update", error);

  }
};

const resetPage = async (req, res) => {
  // res.render('')
};

const updatePassword = async (req, res) => {
  try {
    console.log("entered update pass");
    let user_id = req.query.id;
    let data = req.body;
    // console.log(data);
    // console.log(user_id);
    let passwordQuery = `update employee_bd set password='${data.password}' where user_id=${user_id}`;
    const [passwordRes, index] = await db.query(passwordQuery);
    console.log(passwordRes);
    sendResponse(res, 200, "update password on set", passwordRes);

  } catch (error) {
    console.log(error);

    sendResponse(res, 500, "on password updated", error);

  }
};
//////////////////////////////////////////////leaves /////////////////////////////////
const allLeaves = async (req, res) => {
  try {
    // let data = req.body;

    let sql = `select * from employee_leaves`;
    const [result, index] = await db.query(sql);
    console.log(result);
    sendResponse(res, 200, "get all leaves", result);

  } catch (error) {
    sendResponse(res, 500, "get leaves", error);

  }
};

const approveLeave = async (req, res) => {
  try {
    let leave_id = req.query.leave_id;
    let status = req.query.status;
    let sql = `update employee_leaves set status='${status}' where id=${leave_id}`;
    const [result, index] = await db.query(sql);
    console.log(result);
    sendResponse(res, 200, "approve leave", result);

  } catch (error) {
    sendResponse(res, 500, "approve leave", error);

  }
};


//////////////////////////////////////////////// All checkin of all user on the date ///////////////////

const getAllCheckinData = async (req, res) => {
  try {

    // const time =
    // currentDate.getHours() +
    // ":" +
    // currentDate.getMinutes() +
    // ":" +
    // currentDate.getSeconds();
    // const breakInTimestamp = date + " " + time;
    // console.log(`time : ${breakInTimestamp}`);
    // console.log(date);

    // let ex = `select DATE_SUB(curdate(),INTERVAL 0 DAY) as date`;
    // let [result, index] = await db.query(ex);
    // let yesterday = result[0].date;
    // let y_str = yesterday.toJSON().slice(0,10);
    // let day = yesterday.toString().slice(0,3);
    // console.log(day);

    // console.log(y_str);

    // let user_id = req.query.id;

    const currentDate = new Date();
    const date = new Date().toJSON().slice(0, 10);


    let checkQuery = `select * from employee_checkin where checkin_time like '${date}%'`;
    let [result2, index2] = await db.query(checkQuery);

    // console.log(result);
    sendResponse(res, 200, "all checkout data retreived", result2);


  } catch (error) {
    sendResponse(res, 500, "all checkout data not retreived", error);
  }
}


////////////////////////////////// All breakin of a user on the date///////////////////////////////////
const getUserBreakinData = async (req, res) => {
  try {
    const currentDate = new Date();
    const date = new Date().toJSON().slice(0, 10);
    const time =
      currentDate.getHours() +
      ":" +
      currentDate.getMinutes() +
      ":" +
      currentDate.getSeconds();
    const breakInTimestamp = date + " " + time;
    console.log(`time : ${breakInTimestamp}`);
    console.log(date);

    let user_id = req.query.id;

    let checkQuery = `select * from employee_breakin where user_id=${user_id} and breakin_time like '${date}%'`;
    let [result, index] = await db.query(checkQuery);
    console.log(result);
    sendResponse(res, 200, "breakin data retreived", result);
  } catch (error) {
    sendResponse(res, 500, "breakin data not retreived", error);
  }
};



//////////////////////////////////to show checkin out of that user  //////////////////////////////////
const getUserCheckinData = async (req, res) => {
  try {
    let user_id = req.query.id;
    const currentDate = new Date();
    const date = new Date().toJSON().slice(0, 10);
    const time =
      currentDate.getHours() +
      ":" +
      currentDate.getMinutes() +
      ":" +
      currentDate.getSeconds();
    const breakInTimestamp = date + " " + time;
    console.log(`time : ${breakInTimestamp}`);
    console.log(date);

    // let ex = `select DATE_SUB(curdate(),INTERVAL 0 DAY) as date`;
    // let [result, index] = await db.query(ex);
    // let yesterday = result[0].date;
    // let y_str = yesterday.toJSON().slice(0,10);
    // let day = yesterday.toString().slice(0,3);
    // console.log(day);

    // console.log(y_str);
    let checkQuery = `select * from employee_checkin where user_id=${user_id} order by id desc limit 1`;
    let [result, index] = await db.query(checkQuery);

    // console.log(result);
    sendResponse(res, 200, "checkin data retreived", result);
  } catch (error) {
    sendResponse(res, 500, "checkin data not retreived", error);
  }
};

/////////////////////////////////////////Update checkin out & break in break out //////////////////////
const setData = async (req, res) => {
  try {
    let user_id = req.query.id;
    let breakin = req.body.breakin;

    breakin.forEach(async (ele) => {

      let updateBreakout = `update employee_breakin set breakout_time='${ele.breakout_time}' where id=${ele.id} and user_id=${user_id}`;

      let [updateres1, index1] = await db.query(updateBreakout);
      // sendResponse(res, 200, "breakin data updated", updateres1);
      console.log(updateres1);

    });

    let check = req.body.checkin;
    let checkout = `update employee_checkin set checkout_time='${check.checkout_time}' where id=${check.id} and user_id=${check.user_id}`;
    let [updateres2, index2] = await db.query(checkout);
    sendResponse(res, 200, "breakin data updated", updateres2);


  } catch (error) {
    console.log(error);
    sendResponse(res, 500, "data not updated", error);
  }
}




module.exports = {
  listData,
  listEmployee,
  permissionEdit,
  onReject,
  onboardForm,
  updateOnboard,
  resetPage,
  updatePassword,
  allLeaves,
  approveLeave,
  getUserBreakinData,
  getUserCheckinData,
  getAllCheckinData,
  setData,
  getUserCheckinData
};
