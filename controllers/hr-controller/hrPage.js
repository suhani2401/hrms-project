const db = require("../../config/db");
const { sendResponse } = require("../../helper/sendResponse");
// const { sendMail } = require("../../config/mailer");
const sendMail = require("../nodemailer");
const { getISTTime } = require('../../helper/getISTTime')
const jwt = require("jsonwebtoken")


// candidate list who has applied for job via form--------------------------------------
const listData = async (req, res) => {
  try {
    console.log("hr list");

    let getDataQuery = `select * from employee_bd where is_employee is null and password is null order by user_id desc`;

    let [result, index] = await db.query(getDataQuery);
    if (result.length == 0) {
      return sendResponse(res, 200, "No Record Found")
    }
    // console.log(result);
    return sendResponse(res, 200, "list data retrieved", result);
  } catch (error) {
    // console.log(error);

    return sendResponse(res, 500, "list data not retrieved", error);
  }
};


//list of employee who are onboarded by hr -------------------------------
const listEmployee = async (req, res) => {
  try {
    console.log("hr list");

    let getDataQuery = `select * from employee_bd where is_employee = 1 order by user_id desc`;

    let [result, index] = await db.query(getDataQuery);
    if (result.length == 0) {
      return sendResponse(res, 200, "No Record Found")
    }
    // console.log(result);
    return sendResponse(res, 200, "list data retrieved", result);
  } catch (error) {
    // console.log(error);

    return sendResponse(res, 500, "list data not retreived", error);
  }
};


// permissions are given to employee---------------------------------at hr side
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

    let UpdatePermissionQuery = `update employee_bd set batch = '${batch_time}', allowed_wfh = ${allowed_wfh}, dept = '${req.body.Dept}', designation = '${req.body.desgn}' where email = '${req.body.email}'`;

    let [result, index] = await db.query(UpdatePermissionQuery);

    // if(req.body.Dept != "--Select Department--"){
    //   const query1 = `update employee_bd set dept = '${req.body.Dept}' where email = '${req.body.email}'`
    //   await db.query(query1)
    // }

    // if(req.body.desgn != "--Select Designation--"){
    //   const query2 = `update employee_bd set designation = '${req.body.desgn}' where email = '${req.body.email}'`
    //   await db.query(query2)
    // }

    // console.log(result);
    sendResponse(res, 200, "Permissions updated", result);
  } catch (error) {
    // console.log(error);

    sendResponse(res, 500, "Permissions not updates", error);
  }
}

// search filter with name 

// rejecting candidate at hr side
const onReject = async (req, res) => {
  try {
    let user_id = req.body.user_id;
    let name = req.body.name;
    console.log(req.body);
    let query = `update employee_bd set is_employee=0 where user_id=${user_id}`

    let subject = 'Rejection Mail';

    let html = `
    <p style="font-weight: 600; text-transform: capitalize; font-size: 1.3em;">Dear ${name},</p>
    <p style="color: #B92C2C; font-size: 1.3em; text-align: justify;">We're really sorry, but we won't be able to move forward with your proposal. Wishing you all the best in your future endeavors.</p>`;

    let [result, index] = await db.query(query);
    sendMail(
      `${req.body.email}`,
      subject,
      html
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


// onboarding employee at hr side with mail for reset password 
const updateOnboard = async (req, res) => {
  // console.log("here");


  let user_id = req.body.user_id;
  let data = req.body;
  console.log(req.body);
  console.log(user_id);
  try {

    let updateQuery = `update employee_bd set dept='${data.department}',designation='${data.designation}',given_ctc='${data.given_ctc}',joining_date='${data.joining}' where user_id = '${user_id}'`;
    let [result, index] = await db.query(updateQuery);

    let insertDocs = `insert into employee_documents(user_id)  values(${req.body.user_id})`;
    await db.query(insertDocs);
    let employee_social_network = `insert into employee_social_network (user_id) values(${req.body.user_id})`;
    await db.query(employee_social_network);

    let curr_date = new Date();
    //    console.log(curr_date.getFullYear());
    let count = `select count(*) as cnt,dept from employee_bd group by dept`;
    let [result2, index2] = await db.query(count);
    //   console.log(result2);

    let short_dept = {
      'Hr': 'HR',
      'development': 'DEV',
      'design': 'DESIGN',
      'Admin': 'ADMIN',
      'Web Designing': 'WEBDESIGN',
      'Marketing': 'MKT',
      'seo': 'SEO',
      'Management': 'MNG',
      'Graphic Designing': 'GRADESIGN',
      'Networking': 'NET',
      'Business Analyst"': 'BA',
      'Testing': 'TEST',
      'DevOps': 'DEVOPS',
      'Operations Manager': 'OPSMNG',
      'Solution Architect': 'SA'
    }

    let emp_str = "";
    result2.forEach((ele) => {
      if (ele.dept == data.department) {
        let cnt = ele.cnt;
        cnt++;
        // emp_str = `${curr_date.getFullYear()}${short_dept[data.department]}${cnt}`;
        let year = curr_date.getFullYear();
        
        let new_year=year.toString().slice(2,4);
        emp_str = `${new_year}${short_dept[data.department]}${cnt}`;
        console.log(emp_str);
      }
    });

    let updateQuery2 = `update employee_bd set emp_id='${emp_str}' where user_id=${user_id}`;
    let [updateRes, index3] = await db.query(updateQuery2);
    let token = jwt.sign({
      email: req.body.email
    }, process.env.SECRET_KEY, { expiresIn: "1h" });

    let name = req.body.fname + ' ' + req.body.lname;
    // console.log(req.body.email);
    // console.log("token of mailllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllll",token);
    

    console.log(updateRes);
    let subject = "Congratulations  for Selection";
    let link = "192.168.22.138:3000/set-password";
    sendMail(
      `${req.body.email}`,
      subject,
      `<p style="font-weight: 600; text-transform: capitalize; font-size: 1.5em;">Dear ${name},</p>
      <p style="font-size: 1.5em; font-weight: bold;">Welcome to the team.</p>
      <p style="font-size: 1.3em; text-align: justify;">Your account in eSparkBiz HRMS has been created.  Please set password for your account access.</p>
     
      <a href='http://${link}/?email=${req.body.email}/?token=${token}' style="text-decoration: underline; text-decoration-thickness: 1px; font-size: 1.3em">Set Password</a>
      <p style="color:rgb(228, 31, 31); font-size: 1.3em; margin-top: 20px;">Note: Link is only valid for 1 Hour</p>`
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


// validation date for onboarding----------------------------------------------------------
async function validateOnBoardDate(req,res,next){
  console.log("i am inside validateOnBoardDate.............................................");
  let joining=req.body.joining;
  let joining_date=new Date(joining);
  let todayDate= new Date();
  if(todayDate.getFullYear()==joining_date.getFullYear()&&todayDate.getMonth()==joining_date.getMonth()&&todayDate.getDate()==joining_date.getDate()){
    console.log("today's date................onBoarding.............");
    next();
  }
  else if(todayDate.getTime()<joining_date.getTime()){
    console.log("success..................onBoarded");
    next();
  }
  else{
    return sendResponse(res,500,"Invalid Date")
  }
}


const resetPage = async (req, res) => {
  // res.render('')
};


// not used---------------
const updatePassword = async (req, res) => {
  try {
    console.log("entered update pass");
    let user_id = req.query.id;
    let data = req.body;
    // console.log(data);
    // console.log(user_id);
    let passwordQuery = `update employee_bd set password='${data.password}', is_employee=1 where user_id=${user_id}`;
    const [passwordRes, index] = await db.query(passwordQuery);
    console.log(passwordRes);
    sendResponse(res, 200, "update password on set", passwordRes);

  } catch (error) {
    console.log(error);

    sendResponse(res, 500, "on password updated", error);

  }
};

//////////////////////////////////////////////leaves for hr /////////////////////////////////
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

// approve  and reject leave at hr side using status from frontend-----------------------------------------
const approveLeave = async (req, res) => {
  try {
    console.log(req.body);

    let leave_id = req.body.data.id;
    let status = req.body.data.status;
    let sql = `update employee_leaves set status='${status}' where id=${leave_id}`;
    const [result, index] = await db.query(sql);
    console.log(result);
    sendResponse(res, 200, "approve leave", result);

  } catch (error) {
    console.log(error);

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

    // console.log("checkin",result2);
    sendResponse(res, 200, "all checkout data retreived", result2);


  } catch (error) {
    sendResponse(res, 500, "all checkout data not retreived", error);
  }
}

function convertTimeStamp(str) {
  console.log(str);
  
  let arr = str.split(" ");
  console.log("timestamp................................................................",arr);
  
  let newstr = arr[0] + 'T' + arr[1] + '.000Z'
  return newstr;
}
////////////////////////////////// All breakin of a user on the date///////////////////////////////////
const getUserBreakinData = async (req, res) => {
  try {
    console.log("inside breakin data");

    const currentDate = new Date();
    const date = new Date().toJSON().slice(0, 10);
    const time =
      currentDate.getHours() +
      ":" +
      currentDate.getMinutes() +
      ":" +
      currentDate.getSeconds();
    const breakInTimestamp = date + " " + time;
    // console.log(`time : ${breakInTimestamp}`);
    // console.log("here", date);

    let user_id = req.body.data.user_id;

    let checkQuery = `select * from employee_breakin where user_id=${user_id} and breakin_time like '${date}%'`;
    let [result, index] = await db.query(checkQuery);
    console.log("Breakin......................................", result);
    let breakinArr = [];
    result.forEach((ele) => {
      let breakin;
      let breakout;
      if (ele.breakin_time) {
        breakin = convertTimeStamp(getISTTime(ele.breakin_time));
      } else {
        breakin = null;
      }
      if (ele.breakout_time) {
        breakout = convertTimeStamp(getISTTime(ele.breakout_time));
      } else {
        breakout = null;
      }
      let obj = {
        id: ele.id,
        user_id: ele.user_id,
        breakin_time: breakin,
        breakout_time: breakout
      }
      breakinArr.push(obj);
    })
    console.log("breakin", breakinArr);
    sendResponse(res, 200, "breakin data retreived", breakinArr);
  } catch (error) {
    sendResponse(res, 500, "breakin data not retreived", error);
  }
};



//////////////////////////////////to show checkin out of that user  //////////////////////////////////
const getUserCheckinData = async (req, res) => {
  try {
    let user_id = req.body.data.user_id;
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
    let checkinArr = [];
    result.forEach((ele) => {
      let checkin;
      let checkout;
      if (ele.checkin_time != null) {

        checkin = convertTimeStamp(getISTTime(ele.checkin_time));
      } else {
        checkout = ele.checkout_time;
      }
      if (ele.checkout_time != null) {

        checkout = convertTimeStamp(getISTTime(ele.checkout_time));
      } else {
        checkout = ele.checkout_time;
      }
      let obj = {
        id: ele.id,
        user_id: ele.user_id,
        checkin_time: checkin,
        checkout_time: checkout
      }
      checkinArr.push(obj);
    })
    console.log("checkin", checkinArr);
    sendResponse(res, 200, "checkin data retreived", checkinArr);
  } catch (error) {
    sendResponse(res, 500, "checkin data not retreived", error);
  }
};

/////////////////////////////////////////Update checkin out & break in break out //////////////////////
const setData = async (req, res) => {
  try {
    // console.log("setdata body", req.body);
    let checkin_id = req.body.checkin_id;
    let user_id = req.body.user_id;
    let breakin = req.body.breakin_time;
    let breakout = req.body.breakout_time;
    let break_id = req.body.breakin_id;
    let checkin = req.body.chekin_time;
    let checkout = req.body.checkout_time;
    // breakin.forEach(async (ele) => {
    console.log(breakin, breakout,'.......................................................................................................................................................................................');
    if (breakin != undefined && Array.isArray(breakin)) {

      let i = 0;
      for (const item of breakin) {
        if(breakout[i] != '' && item > breakout[i]){
          console.log("Breakout time is earlier than Breakin time         1");
          return sendResponse(res, 500, "Breakout time is earlier than Breakin time");
        }
        i++;
      }

      for (let i = 0; i < breakin.length; i++) {
        is_null_breakout = breakout[i] == '' ? null : `'${breakout[i]}'`;
        // const element = array[i];

        let updateBreakout = `update employee_breakin set breakin_time='${breakin[i]}', breakout_time=${is_null_breakout} where id=${break_id[i]}`;
        // console.log(updateBreakout);
        let [updateres1, index1] = await db.query(updateBreakout);
        // sendResponse(res, 200, "breakin data updated", updateres1);
        // console.log(updateres1);

        // let commentedit = `update employee_comments set is_comment_edited=1 where id=${req.body.comment_id}`
        // let [updateComment] = await db.query(commentedit)

      }
      //   sendResponse(res, 200, "breakin data updated");

    }
    else if (breakin != undefined) {

      if(breakin > breakout){
        console.log("Breakout time is earlier than Breakin time                 2");
        return sendResponse(res, 500, "Breakout time is earlier than Breakin time");
      }

      let updateBreakout = `update employee_breakin set breakin_time='${breakin}', breakout_time='${breakout}' where id=${break_id}`;
      // console.log(updateBreakout);
      let [updateres1, index1] = await db.query(updateBreakout);
      // sendResponse(res, 200, "breakin data updated", updateres1);
      // console.log(updateres1);

      // let commentedit = `update employee_comments set is_comment_edited=1 where id=${req.body.comment_id}`
      // let [updateComment] = await db.query(commentedit)
      //sendResponse(res, 200, "chekin data updated", {updateres1,updateComment});

    }

    // });

    // let check = req.body.checkin;
    console.log("checkout", checkout);

    if (checkout != "") {

      if(checkin > checkout){
        console.log("Checkout time is earlier than Checkin time              3");
        return sendResponse(res, 500, "Checkout time is earlier than Checkin time");
      }

      let checkoutQuery = `update employee_checkin set checkin_time='${checkin}',checkout_time='${checkout}' where id=${checkin_id}`;
      let [updateres2, index2] = await db.query(checkoutQuery);
      console.log(updateres2);
      // let commentedit = `update employee_comments set is_comment_edited=1 where id=${req.body.comment_id}`
      // let [updateComment] = await db.query(commentedit)
      //  sendResponse(res, 200, "chekin data updated", {updateres2,updateComment});
    } else {

      // if(checkin > checkout){
      //   console.log("Checkout time is earlier than Checkin time              4");
      //   return sendResponse(res, 500, "Checkout time is earlier than Checkin time");
      // }

      let checkoutQuery = `update employee_checkin set checkin_time='${checkin}', checkout_time = null where id=${checkin_id}`;
      let [updateres2, index2] = await db.query(checkoutQuery);
      console.log(updateres2);
      // let commentedit = `update employee_comments set is_comment_edited=1 where id=${req.body.comment_id}`
      // let [updateComment] = await db.query(commentedit)
      // sendResponse(res, 200, "chekin data updated", {updateres2,updateComment});
    }
    
    let commentedit = `update employee_comments set is_comment_edited=1 where id=${req.body.comment_id}`
    let [updateComment] = await db.query(commentedit)
    sendResponse(res, 200, "Comment Solved");

  } catch (error) {
    console.log("error in updating", error);
    sendResponse(res, 500, "Comment Not Solved", error);
  }
}

function dateFormat(date) {
  // console.log(date);
  let datestr = date
  if (datestr.search("/") != -1) {
    let arr = datestr.split('/')
    // console.log(arr);
    let str = arr[2] + "-" + arr[1] + "-" + arr[0];
    // console.log(str);
    return str;
  } else if (datestr.search("-")) {
    let arr = datestr.split('-')
    // console.log(arr);
    let str = arr[2] + "-" + arr[1] + "-" + arr[0];
    // console.log(str);
    return str;

  }
}
const listComment = async (req, res) => {
  try {
    const datea = new Date().toJSON().slice(0, 10);
    console.log(req.body);
    const date = req.body.data.date;
    console.log(date);

    // let curr_date = dateFormat(date)
    // console.log("currdate",curr_date);

    let query = `select employee_bd.emp_id,employee_bd.fname,employee_bd.lname,employee_comments.* from employee_comments inner join employee_bd on employee_bd.user_id = employee_comments.user_id where comment_at like '${date}%' and is_comment_edited = 0`
    let [result] = await db.query(query);
    console.log(result);
    sendResponse(res, 200, "Data for comment list", result)

  } catch (error) {
    console.log(error);
    sendResponse(res, 500, error, error)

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
  getUserCheckinData,
  listComment,
  validateOnBoardDate
};
