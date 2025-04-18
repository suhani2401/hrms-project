const db = require("../../config/db");
const { sendResponse } = require("../../helper/sendResponse");

/*------------------------------Filter By Activity Status-------------------------------------------- */
exports.hrAttendanceFilterByActivityStatus = async (req, res) => {
  const { activityStatus } = req.body;
  // const { yesterday, today } = yesterdayCheckout();
  var today = new Date();
  var dd = String(today.getDate()).padStart(2, "0");
  var mm = String(today.getMonth() + 1).padStart(2, "0"); //January is 0!
  var yyyy = today.getFullYear();

  today = yyyy + "-" + mm + "-" + dd;

  try {
    // ----------------------------ACTIVITY STATUS : ALL-----------------------------------------
    if (activityStatus == "all") {
      // ------------ for checkin  -------------
      try {
        let sql1 = `SELECT employee_bd.emp_id, employee_bd.fname,employee_bd.lname, DATE_FORMAT(employee_checkin.checkin_time, '%Y-%m-%d') AS            checkin_date,employee_checkin.checkin_time 
            FROM employee_bd
            INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
            WHERE DATE(employee_checkin.checkin_time) = Date(now()); `;

        let [checkInResult, index1] = await db.query(sql1);
        // console.log("checkin:  ", checkInResult);

        // ------------   for leave      --------------

        let sql21 = `select * from employee_leaves WHERE (DATE(leave_date) = Date(now())) and status = 'approved'`;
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

        // console.log(" this is my result: ", bdResult);

        // -------------   for forgetcheckin      ------------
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
            // console.log("forgetCheckin  ------ :  ", rsql33[0]);
            forgetCheckin.push(rsql33[0]);
          }
        }
        return sendResponse(res, 200, "data fetched", {
          checkInResult,
          leave_arr,
          forgetCheckin,
        });
      } catch (error) {
        return sendResponse(
          res,
          500,
          "Failed to Load attendance for activity status all", error
        );
      }
    }
    // -----------------------ACTIVITY STATUS : CHECKIN-----------------------------------------
    else if (activityStatus == "checkin") {
      try {
        let sql1 = `SELECT employee_bd.emp_id, employee_bd.fname,employee_bd.lname, DATE_FORMAT(employee_checkin.checkin_time, '%Y-%m-%d') AS            checkin_date,employee_checkin.checkin_time 
  FROM employee_bd
  INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
  WHERE DATE(employee_checkin.checkin_time) = Date(now()); `;

        let [checkInResult, index1] = await db.query(sql1);
        console.log("checkin:  ", checkInResult);
        return sendResponse(
          res,
          200,
          "Attendance Filter By Check in done",
          checkInResult
        );
      } catch (error) {
        return sendResponse(
          res,
          500,
          "Failed to Load attendance for activity status checkin", error
        );
      }
    }

    // -----------------------------ACTIVITY STATUS : LEAVE--------------------------------------
    else if (activityStatus == "leave") {
      try {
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
        return sendResponse(
          res,
          200,
          "Attendance Filter By Check out done",
          leave_arr
        );
      } catch (error) {
        return sendResponse(
          res,
          500,
          "Failed to Load attendance for activity status leave", error
        );
      }
    }

    //------------------------------ACTIVITY STATUS : FORGET CHECKIN-------------------------------
    else if (activityStatus == "other") {
      try {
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
            // console.log("forgetCheckin  ------ :  ", rsql33[0]);
            forgetCheckin.push(rsql33[0]);
          }
        }
        return sendResponse(res, 200, "Attendance Filter By Forget Check in done",
          forgetCheckin);
      
      } catch (error) {
        return sendResponse(
          res,
          500,
          "Failed to Load attendance for activity status forget checkin", error
        );
      }
    } else {
    }
  } catch (error) {
    return sendResponse(res, 500, "Failed to Load attendance", error);
  }
};

/*------------------------------------------Search By Name------------------------------------------- */
exports.hrAttendanceSearchByName = async (req, res) => {
  const { empName } = req.body;
  console.log(empName);
  var today = new Date();
  var dd = String(today.getDate()).padStart(2, "0");
  var mm = String(today.getMonth() + 1).padStart(2, "0"); //January is 0!
  var yyyy = today.getFullYear();
  today = yyyy + "-" + mm + "-" + dd;

     // ----------------------------ACTIVITY STATUS : ALL-----------------------------
      // ------------ for checkin  -------------
      try {
        let sql1 = `SELECT employee_bd.emp_id, employee_bd.fname,employee_bd.lname, DATE_FORMAT(employee_checkin.checkin_time, '%Y-%m-%d') AS checkin_date,employee_checkin.checkin_time 
            FROM employee_bd
            INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
            WHERE DATE(employee_checkin.checkin_time) = Date(now()) and ((employee_bd.fname like '%${empName}%' or employee_bd.lname like '%${empName}%') OR (CONCAT(employee_bd.fname, ' ', employee_bd.lname) LIKE '%${empName}%') OR (CONCAT(employee_bd.lname, ' ', employee_bd.fname) LIKE '%${empName}%')); `;

        let [checkInResult, index1] = await db.query(sql1);
        // console.log("checkin:  ", checkInResult);

        // ------------   for leave      --------------

        let sql21 = `select distinct(user_id) from employee_leaves WHERE (DATE(leave_date) = Date(now())) and status = 'approved'`;
        let [Rsql21, index21] = await db.query(sql21);
        // console.log("leaveResult--------------------------:  ", Rsql21);

        var leave_arr = [];

        for (i = 0; i < Rsql21.length; i++) {
          // console.log('helllllooooooooooo');

          let sql22 = `select employee_bd.fname,employee_bd.lname,employee_bd.emp_id,DATE_FORMAT(employee_checkin.checkout_time, '%Y-%m-%d') AS checkout_date,employee_checkin.checkout_time
                    from employee_checkin
                    inner join employee_bd ON employee_bd.user_id=employee_checkin.user_id 
                    WHERE employee_checkin.user_id='${Rsql21[i].user_id}' and ((employee_bd.fname like '%${empName}%' or employee_bd.lname like '%${empName}%') OR (CONCAT(employee_bd.fname, ' ', employee_bd.lname) LIKE '%${empName}%') OR (CONCAT(employee_bd.lname, ' ', employee_bd.fname) LIKE '%${empName}%')) order by checkout_date desc limit 1;`;

          let [Rsql22, index22] = await db.query(sql22);
          console.log("leaveResult of 22 :  ", Rsql22[0]);
          leave_arr.push(Rsql22[0]);
        }

        // console.log(" this is my result: ", bdResult);

        // -------------   for forgetcheckin      ------------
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
                        WHERE employee_bd.user_id = '${bdResult[i].user_id}' and ((employee_bd.fname like '%${empName}%' or employee_bd.lname like '%${empName}%') OR (CONCAT(employee_bd.fname, ' ', employee_bd.lname) LIKE '%${empName}%') OR (CONCAT(employee_bd.lname, ' ', employee_bd.fname) LIKE '%${empName}%')) order by checkout_date desc limit 1`;

            // yesterday

            let [rsql33, index33] = await db.query(sql33);
            // console.log("forgetCheckin  ------ :  ", rsql33[0]);
            forgetCheckin.push(rsql33[0]);
          }
        }
        return sendResponse(res, 200, "data fetched", {
          checkInResult,
          leave_arr,
          forgetCheckin,
        });
  } catch (error) {
    return sendResponse(res, 500, "Internal Server Error", error);
  }
}

/*---------------------------------Filter By Activity Date--------------------------------------------*/
exports.hrAttendanceFilterByDate = async (req, res) => {
  const { date } = req.body;
  console.log("custom", date);

  try {
    let sql1 = `SELECT employee_bd.emp_id, employee_bd.fname,employee_bd.lname, DATE_FORMAT(employee_checkin.checkin_time, '%Y-%m-%d') AS checkin_date,employee_checkin.checkin_time 
        FROM employee_bd
        INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
        WHERE DATE(employee_checkin.checkin_time) = '${date}' order by checkin_date desc`;

    let [checkInResult, index1] = await db.query(sql1);
    console.log("checkin:  ", checkInResult);

    // ------------   for leave      --------------

    let sql21 = `select distinct(user_id) from employee_leaves WHERE (DATE(leave_date) =  '${date}') and status = 'approved'`;
    let [Rsql21, index21] = await db.query(sql21);
    // console.log("leaveResult--------------------------:  ", Rsql21);

    var leave_arr = [];

    for (i = 0; i < Rsql21.length; i++) {
      console.log('helllllooooooooooo');  

      let sql22 = `select employee_bd.fname,employee_bd.lname,employee_bd.emp_id,DATE_FORMAT(employee_checkin.checkout_time, '%Y-%m-%d') AS checkout_date,employee_checkin.checkout_time
                from employee_checkin
                inner join employee_bd ON employee_bd.user_id=employee_checkin.user_id 
                WHERE employee_checkin.user_id='${Rsql21[i].user_id}' and date(employee_checkin.checkout_time) < '${date}' order by checkout_date desc limit 1;`;

      let [Rsql22, index22] = await db.query(sql22);
      console.log("leaveResult of 22 :  ", Rsql22[0]);
      leave_arr.push(Rsql22[0]);
    }


    // -------------   for forgetcheckin      ------------
    let sql = `select * from employee_bd where is_employee='1'`;
    let [bdResult, index] = await db.query(sql);
    // console.log(" this is my result: ", bdResult);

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
        let sql33 = `SELECT employee_bd.emp_id, employee_bd.fname,employee_bd.lname,DATE_FORMAT(employee_checkin.checkout_time, '%Y-%m-%d') AS   checkout_date ,employee_checkin.checkout_time
                      FROM employee_bd
                    INNER JOIN employee_checkin ON employee_bd.user_id=employee_checkin.user_id 
                    WHERE employee_bd.user_id = '${bdResult[i].user_id}' and date(employee_checkin.checkout_time) < '${date}' order by checkout_date desc limit 1`;

        // yesterday

        let [rsql33, index33] = await db.query(sql33);
        // console.log("forgetCheckin  ------ :  ", rsql33[0]);
        forgetCheckin.push(rsql33[0]);
      }
    }
    return sendResponse(res, 200, "data fetched", {
      checkInResult,
      leave_arr,
      forgetCheckin,
    });
  } catch (error) {
    return sendResponse(res, 500, "Internal Server Error", error);
  }
}
