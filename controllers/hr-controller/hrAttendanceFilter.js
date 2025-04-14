const db = require("../../config/db");
const { sendResponse } = require("../../helper/sendResponse");

function yesterdayCheckout() {
  var today = new Date();
  var dd = String(today.getDate()).padStart(2, "0");
  var mm = String(today.getMonth() + 1).padStart(2, "0"); //January is 0!
  var yyyy = today.getFullYear();

  today = yyyy + "-" + mm + "-" + dd;

  // console.log(today);

  var yesterday = new Date(Date.now() - 1);
  // console.log(yesterday);
  let string = String(yesterday);
  // console.log(string);

  var Ytoday = new Date();
  var yesterday = new Date(Ytoday);

  yesterday.setDate(Ytoday.getDate() - 1);
  // console.log("Original Date : ",yesterday);

  var month = Ytoday.getMonth() + 1;

  yesterday = yesterday.getFullYear() + "-" + month + "-" + yesterday.getDate();
  return {yesterday, today};
}

exports.hrAttendanceFilterByActivityStatus = async (req, res) => {
  const { activityStatus } = req.body;
  const {yesterday, today} = yesterdayCheckout();

  try {
    let sql;
    // ----------------------------ACTIVITY STATUS : ALL-----------------------------------------
    if (activityStatus == "all") {
      // ------------ for checkin  -------------

      let sql1 = `SELECT employee_bd.user_id,employee_bd.emp_id, employee_bd.fname,employee_bd.lname, DATE_FORMAT(employee_checkin.checkin_time, '%Y-%m-%d') AS            checkin_date,employee_checkin.checkin_time 
    FROM employee_bd
    INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
    WHERE DATE(employee_checkin.checkin_time) = Date(now());`;

      let [checkInResult, index1] = await db.query(sql1);
      // console.log("checkin:  ", checkInResult);

      // ------------   for leave      --------------

      let sql21 = `select * from employee_leaves WHERE (DATE(leave_date) = Date(now()))`;

      let [Rsql21, index21] = await db.query(sql21);
      // console.log("leaveResult:  ", Rsql21);

      var leave_arr = [];

      for (i = 0; i < Rsql21.length; i++) {
        let sql22 = `select employee_bd.emp_id,employee_bd.fname,employee_bd.lname,DATE_FORMAT(employee_checkin.checkout_time, '%Y-%m-%d') AS checkout_date,employee_checkin.checkout_time
                from employee_checkin
                inner join employee_bd ON employee_bd.user_id=employee_checkin.user_id 
                WHERE (DATE(employee_checkin.checkin_time) = '${yesterday}' AND employee_checkin.user_id='${Rsql21[i].user_id}' );`;

        let [Rsql22, index22] = await db.query(sql22);
        // console.log("leaveResult of 22 :  ", Rsql22[0]);
        leave_arr.push(Rsql22[0]);
      }

      // console.log("this is final leave array: ", leave_arr);

      let sql = `select * from employee_bd where is_employee='1'`;
      let [bdResult, index] = await db.query(sql);
      // console.log(" this is my result: ", bdResult);

      // -------------   for forgetcheckin      ------------

      let forgetCheckin = [];
      for (i = 0; i < bdResult.length; i++) {
        let sql31 = `select * from employee_leaves where user_id='${bdResult[i].user_id}' and date(leave_date) = '${today}'`;
        // current date
        let [rsql31, index31] = await db.query(sql31);

        let sql32 = `select * from employee_checkin where user_id="${bdResult[i].user_id}" and date(checkin_time)='${today}'`;
        // current date
        let [rsql32, index32] = await db.query(sql32);

        if (rsql31.length == 0 && rsql32.length == 0) {
          // console.log("inside...");
          let sql33 = `SELECT employee_bd.emp_id, employee_bd.fname,employee_bd.lname, employee_checkin.checkout_time
                      FROM employee_bd
                    INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
                    WHERE (DATE(employee_checkin.checkout_time) = '${yesterday}' and employee_bd.user_id = '${bdResult[i].user_id}')`;
          // yesterday

          let [rsql33, index33] = await db.query(sql33);
          // console.log("forgetCheckin  ------ :  ", rsql33[0]);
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

    // -----------------------ACTIVITY STATUS : CHECKIN-----------------------------------------
    else if (activityStatus == "checkin") {
      sql = `SELECT employee_bd.user_id,employee_bd.emp_id, employee_bd.fname,employee_bd.lname, DATE_FORMAT(employee_checkin.checkin_time, '%Y-%m-%d') AS            checkin_date,employee_checkin.checkin_time 
    FROM employee_bd
    INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
    WHERE DATE(employee_checkin.checkin_time) = Date(now());`;

      let [checkInResult, index1] = await db.query(sql);
      // console.log("checkin:  ", checkInResult);
      return sendResponse(
        res,
        200,
        "Attendance Filter By Check in done",
        checkInResult
      );
    }

    // -----------------------------ACTIVITY STATUS : LEAVE--------------------------------------
    else if (activityStatus == "leave") {
      let sql1 = `select * from employee_leaves WHERE (DATE(leave_date) = Date(now()))`;

      let [Rsql21, index21] = await db.query(sql1);
      // console.log("leaveResult:  ", Rsql21);

      var leave_arr = [];

      for (i = 0; i < Rsql21.length; i++) {
        sql = `select employee_bd.emp_id,employee_bd.fname,employee_bd.lname,DATE_FORMAT(employee_checkin.checkout_time, '%Y-%m-%d') AS checkout_date,employee_checkin.checkout_time
                          from employee_checkin
                          inner join employee_bd ON employee_bd.user_id=employee_checkin.user_id 
                          WHERE (DATE(employee_checkin.checkin_time) = '${yesterday}' AND employee_checkin.user_id='${Rsql21[i].user_id}' );`;
        let [Rsql22, index22] = await db.query(sql);
        // console.log("leaveResult of 22 :  ", Rsql22[0]);
        leave_arr.push(Rsql22[0]);
        return sendResponse(
          res,
          200,
          "Attendance Filter By Check out done",
          leave_arr
        );
      }
    }

    //------------------------------ACTIVITY STATUS : FORGET CHECKIN-------------------------------
    else if (activityStatus == "other") {
      let sql1 = `select * from employee_bd where is_employee='1'`;
      let [bdResult, index] = await db.query(sql1);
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
          //  console.log('hi');

          // console.log("inside...");
          sql = `SELECT employee_bd.emp_id, employee_bd.fname, employee_bd.lname,employee_checkin.checkout_time
                  FROM employee_bd
                  INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
                  WHERE (DATE(employee_checkin.checkout_time) = '${yesterday}' and employee_bd.user_id = '${bdResult[i].user_id}')`;

          // console.log(sql);

          let [rsql33, index33] = await db.query(sql);
          // console.log("forgetCheckin  ------ :  ", rsql33[0]);
          forgetCheckin.push(rsql33[0]);
        }
      }
      return sendResponse(
        res,
        200,
        "Attendance Filter By Forget Check in done",
        forgetCheckin
      );
    } else {
    }
  } catch (error) {
    return sendResponse(res, 500, "Failed to Load attendance");
  }
};

exports.hrAttendanceSearchByName = async (req, res) => {
  const { empName } = req.body;
  console.log(empName);
  const {yesterday, today} = yesterdayCheckout();
  console.log(yesterday);

  try {
    // ------------ for checkin  -------------

    let sql1 = `SELECT employee_bd.user_id,employee_bd.emp_id, employee_bd.fname, employee_bd.lname,DATE_FORMAT(employee_checkin.checkin_time, '%Y-%m-%d') AS            checkin_date,employee_checkin.checkin_time 
FROM employee_bd
INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
WHERE DATE(employee_checkin.checkin_time) = Date(now()) and (employee_bd.fname like "%${empName}%" or employee_bd.lname like "%${empName}%");`;

    let [checkInResult, index1] = await db.query(sql1);
    // console.log("checkin:  ", checkInResult);

    // ------------   for leave      --------------

    let sql21 = `select * from employee_leaves WHERE (DATE(leave_date) = Date(now()))`;

    let [Rsql21, index21] = await db.query(sql21);
    // console.log("leaveResult:  ", Rsql21);

    var leave_arr = [];

    for (i = 0; i < Rsql21.length; i++) {

      let sql22 = `select employee_bd.emp_id,employee_bd.fname,employee_bd.lname,DATE_FORMAT(employee_checkin.checkout_time, '%Y-%m-%d') AS checkout_date,employee_checkin.checkout_time
            from employee_checkin
            inner join employee_bd ON employee_bd.user_id=employee_checkin.user_id 
            WHERE (DATE(employee_checkin.checkin_time) = '${yesterday}' AND employee_checkin.user_id='${Rsql21[i].user_id}' ) and (employee_bd.fname like "%${empName}%" or employee_bd.lname like "%${empName}%");`;

      let [Rsql22, index22] = await db.query(sql22);
      // console.log("leaveResult of 22 :  ", Rsql22[0]);
      leave_arr.push(Rsql22[0]);
    }

    // console.log("this is final leave array: ", leave_arr);

    let sql2 = `select * from employee_bd where is_employee='1'`;
    let [bdResult, index] = await db.query(sql2);
    // console.log(" this is my result: ", bdResult);

    // -------------   for forgetcheckin      ------------

    let forgetCheckin = [];
    
    for (i = 0; i < bdResult.length; i++) {
      let sql31 = `select * from employee_leaves where user_id='${bdResult[i].user_id}' and date(leave_date) = '${today}'`;
      // current date
      let [rsql31, index31] = await db.query(sql31);

      let sql32 = `select * from employee_checkin where user_id="${bdResult[i].user_id}" and date(checkin_time)='${today}'`;
      // current date
      let [rsql32, index32] = await db.query(sql32);
      if (rsql31.length == 0 && rsql32.length == 0) {
        // console.log("inside...");
        let sql33 = `SELECT employee_bd.emp_id, employee_bd.fname, employee_bd.lname,employee_checkin.checkout_time
                  FROM employee_bd
                INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
                WHERE (DATE(employee_checkin.checkout_time) = '${yesterday}' and employee_bd.user_id = '${bdResult[i].user_id}') and (employee_bd.fname like "%${empName}%" or employee_bd.lname like "%${empName}%")`;
        // yesterday

        let [rsql33, index33] = await db.query(sql33);
        // console.log("forgetCheckin  ------ :  ", rsql33[0]);
        forgetCheckin.push(rsql33[0]);
        
      }
    }

    // console.log("final forget checkin result array: ", forgetCheckin);

    return sendResponse(res, 200, "data fetched", {
      checkInResult,
      leave_arr,
      forgetCheckin,
    });
  } catch (error) {
    return sendResponse(res, 500, "Internal Server Error", error);
  }
};

exports.hrAttendanceFilterByDate = async (req, res) => {
  const { date } = req.body;
  console.log('custom', date);
  const ydate = new Date(date);
  const yday = ydate.setDate(ydate.getDate() - 1);
  let yesterday = new Date(yday).toLocaleDateString('en-CA', { year: "numeric", month: "numeric", day: "numeric" });
  try {
    // ----------------------------ACTIVITY STATUS : ALL-----------------------------------------
   // ------------   for checkin      --------------
      let sql1 = `SELECT employee_bd.user_id,employee_bd.emp_id, employee_bd.fname,employee_bd.lname, DATE_FORMAT(employee_checkin.checkin_time, '%Y-%m-%d') AS checkin_date,employee_checkin.checkin_time 
    FROM employee_bd
    INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
    WHERE DATE(employee_checkin.checkin_time) = '${date}';`;

      let [checkInResult, index1] = await db.query(sql1);
      // console.log("checkin:  ", checkInResult);

      // ------------   for leave      --------------

      let sql21 = `select * from employee_leaves WHERE DATE(leave_date) = '${date}'`;
    
      let [Rsql21, index21] = await db.query(sql21);
      // console.log("leaveResult:  ", Rsql21);

      var leave_arr = [];

      for (i = 0; i < Rsql21.length; i++) {
        let sql22 = `select employee_bd.emp_id,employee_bd.fname,employee_bd.lname,DATE_FORMAT(employee_checkin.checkout_time, '%Y-%m-%d') AS checkout_date,employee_checkin.checkout_time
                from employee_checkin
                inner join employee_bd ON employee_bd.user_id=employee_checkin.user_id 
                WHERE (DATE(employee_checkin.checkin_time) = '${yesterday}' AND employee_checkin.user_id='${Rsql21[i].user_id}');`;
        let [Rsql22, index22] = await db.query(sql22);
        console.log(sql22);
        // console.log("leaveResult of 22 :  ", Rsql22[0]);
        leave_arr.push(Rsql22[0]);
      }
      console.log("this is final leave array: ", leave_arr);

      let sql2 = `select * from employee_bd where is_employee='1'`;
      let [bdResult, index] = await db.query(sql2);
      // console.log(" this is my result: ", bdResult);

      // -------------   for forgetcheckin      ------------

      let forgetCheckin = [];
      for (i = 0; i < bdResult.length; i++) {
        let sql31 = `select * from employee_leaves where user_id='${bdResult[i].user_id}' and date(leave_date) = '${date}'`;
        // current date
        let [rsql31, index31] = await db.query(sql31);

        let sql32 = `select * from employee_checkin where user_id="${bdResult[i].user_id}" and date(checkin_time)='${date}'`;
        // current date
        let [rsql32, index32] = await db.query(sql32);

        if (rsql31.length == 0 && rsql32.length == 0) {
          // console.log("inside...");
          let sql33 = `SELECT employee_bd.emp_id, employee_bd.fname, employee_bd.lname,employee_checkin.checkout_time
                      FROM employee_bd
                    INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
                    WHERE (DATE(employee_checkin.checkout_time) = '${yesterday}' and employee_bd.user_id = '${bdResult[i].user_id}')`;
          // yesterday

          let [rsql33, index33] = await db.query(sql33);
          // console.log("forgetCheckin  ------ :  ", rsql33[0]);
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
  catch(error){
    return sendResponse(res, 500, "Internal Server Error", error);
  }
}
