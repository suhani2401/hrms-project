const conn = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");


/*-------------All Employee Activities of the Day i.e check-in,break-in,break-out,check-out---------*/

// localhost:3000/employeeActivities
exports.employeeActivities = async (req, res) => {
    try {
      let sql = `SELECT e.user_id, e.fname, e.lname,c.checkin_time AS activity_time, 'Check-in' AS activity_type
                FROM employee_bd AS e
                LEFT JOIN employee_checkin AS c ON e.user_id = c.user_id
                WHERE DATE(c.checkin_time) = CURDATE()
                UNION ALL
                SELECT e.user_id, e.fname, e.lname,c.checkout_time AS activity_time, 'Check-out' AS activity_type
                FROM employee_bd AS e
                LEFT JOIN employee_checkin AS c ON e.user_id = c.user_id
                WHERE DATE(c.checkout_time) = CURDATE() AND c.checkout_time IS NOT NULL
                UNION ALL
                SELECT e.user_id, e.fname, e.lname,b.breakin_time AS activity_time, 'Break-in' AS activity_type
                FROM employee_bd AS e
                LEFT JOIN employee_breakin AS b ON e.user_id = b.user_id
                WHERE DATE(b.breakin_time) = CURDATE()
                UNION ALL
                SELECT e.user_id, e.fname, e.lname,b.breakout_time AS activity_time, 'Break-out' AS activity_type
                FROM employee_bd AS e
                LEFT JOIN employee_breakin AS b ON e.user_id = b.user_id
                WHERE DATE(b.breakout_time) = CURDATE() AND b.breakout_time IS NOT NULL
                ORDER BY activity_time DESC;`;
  
      let [result] = await conn.query(sql);
      // console.log(result);
      if (result.length === 0) {
        return sendResponse(res,400,"No Employee Activities Available")
  
      }
      let formattedResult = result.map(row=>({
        name : `${row.fname} ${row.lname}`,
        activity : row.activity_type,
        time : row.activity_time? row.activity_time.toLocaleTimeString("en-US",{hour : '2-digit',minute : '2-digit'}) : null
      }))
      return sendResponse(res,200,"Employee Activities Fetched Successfully",formattedResult)
    } catch (error) {
      return sendResponse(res,500,"Internal Server Error")
    }
  };

/*------------------------Search Employee Activities By Name----------------------------------------*/
//localhost:3000/searchEmployeeeActivitiesByName

exports.searchEmployeeeActivities = async(req,res)=>{

  let name = req.body.name.trim();

  // console.log('My name is',name);
  try {
      let sql = `SELECT e.fname, e.lname,c.checkin_time AS activity_time, 'Check-in' AS activity_type
                  FROM employee_bd AS e
                  LEFT JOIN employee_checkin AS c ON e.user_id = c.user_id
                  WHERE DATE(c.checkin_time) = CURDATE() AND ((fname like '%${name}%' or lname like '%${name}%') OR (CONCAT(fname, ' ', lname) LIKE '%${name}%') OR (CONCAT(lname, ' ', fname) LIKE '%${name}%'))
                  UNION ALL
                  SELECT e.fname, e.lname,c.checkout_time AS activity_time, 'Check-out' AS activity_type
                  FROM employee_bd AS e
                  LEFT JOIN employee_checkin AS c ON e.user_id = c.user_id
                  WHERE DATE(c.checkout_time) = CURDATE() AND c.checkout_time IS NOT NULL AND ((fname like '%${name}%' or lname like '%${name}%') OR (CONCAT(fname, ' ', lname) LIKE '%${name}%') OR (CONCAT(lname, ' ', fname) LIKE '%${name}%'))
                  UNION ALL
                  SELECT e.fname, e.lname,b.breakin_time AS activity_time, 'Break-in' AS activity_type
                  FROM employee_bd AS e
                  LEFT JOIN employee_breakin AS b ON e.user_id = b.user_id
                  WHERE DATE(b.breakin_time) = CURDATE() AND ((fname like '%${name}%' or lname like '%${name}%') OR (CONCAT(fname, ' ', lname) LIKE '%${name}%') OR (CONCAT(lname, ' ', fname) LIKE '%${name}%'))
                  UNION ALL
                  SELECT e.fname, e.lname,b.breakout_time AS activity_time, 'Break-out' AS activity_type
                  FROM employee_bd AS e
                  LEFT JOIN employee_breakin AS b ON e.user_id = b.user_id
                  WHERE DATE(b.breakout_time) = CURDATE() AND b.breakout_time IS NOT NULL AND ((fname like '%${name}%' or lname like '%${name}%') OR (CONCAT(fname, ' ', lname) LIKE '%${name}%') OR (CONCAT(lname, ' ', fname) LIKE '%${name}%'))
                  ORDER BY activity_time DESC;`
      
      let [searchEmployeeResult] = await conn.query(sql);
      // console.log(searchEmployeeResult);
      if(searchEmployeeResult.length == 0){
        return sendResponse(res,200,"No Employee Activities Available")
      }
      let formattedSearchEmployeeResult = searchEmployeeResult.map(row=>({
        name : `${row.fname} ${row.lname}`,
        activity : row.activity_type,
        time : row.activity_time? row.activity_time.toLocaleTimeString("en-US",{hour : '2-digit',minute : '2-digit'}) : null
      }))

      return sendResponse(res,200,"Employee Searched Successfully",formattedSearchEmployeeResult)

  } catch (error) {
      return sendResponse(res,500,"Internal Server Error")
  }
}

/*------------------------Search Employee Activities By Time----------------------------------------*/
exports.searchEmployeeActivitiesByTime = async(req,res)=>{
  const {from_time,to_time} = req.body;
  console.log( from_time, to_time );

  try {
    let sql = `SELECT e.user_id, e.fname, e.lname, c.checkin_time AS activity_time , 'Check-in' AS activity_type
                FROM employee_bd AS e LEFT JOIN employee_checkin AS c 
                ON e.user_id = c.user_id
                WHERE DATE(c.checkin_time) = CURDATE() AND TIME(c.checkin_time) BETWEEN '${from_time}' AND '${to_time}'
                UNION All 
                SELECT e.user_id, e.fname, e.lname, c.checkout_time AS activity_time , 'Check-out' AS activity_type
                FROM employee_bd AS e LEFT JOIN employee_checkin AS c 
                ON e.user_id = c.user_id
                WHERE DATE(c.checkout_time) = CURDATE() AND TIME(c.checkout_time) BETWEEN '${from_time}' AND '${to_time}'
                UNION ALL
                SELECT e.user_id, e.fname, e.lname, b.breakin_time AS activity_time , 'Break-in' AS activity_type
                FROM employee_bd AS e LEFT JOIN employee_breakin AS b
                ON e.user_id = b.user_id
                WHERE DATE(b.breakin_time) = CURDATE() AND TIME(b.breakin_time) BETWEEN '${from_time}' AND '${to_time}'
                UNION All
                SELECT e.user_id, e.fname, e.lname, b.breakout_time AS activity_time , 'Break-out' AS activity_type
                FROM employee_bd AS e LEFT JOIN employee_breakin AS b 
                ON e.user_id = b.user_id
                WHERE DATE(b.breakout_time) = CURDATE() AND TIME(b.breakout_time) BETWEEN '${from_time}' AND '${to_time}'
                ORDER BY activity_time DESC;`
    // console.log(sql);
    let [searchEmployeeResultByTime] = await conn.query(sql)
    if(searchEmployeeResultByTime.length == 0){
      return sendResponse(res,200,"No Employee Activities Available")
    }
    let formattedSearchEmployeeResultByTime = searchEmployeeResultByTime.map(row=>({
      name : `${row.fname} ${row.lname}`,
      activity : row.activity_type,
      time : row.activity_time? row.activity_time.toLocaleTimeString("en-US",{hour : '2-digit',minute : '2-digit'}) : null
    }))
    return sendResponse(res,200,"Search Employee Activities By Time Successfully",formattedSearchEmployeeResultByTime)
  } catch (error) {
    return sendResponse(res,500,"Internal Server Error")
  }
}