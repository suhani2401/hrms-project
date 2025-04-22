const conn = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");

/*---------------Employee Attendance(User) i.e Check-in,Break-in,Break-out,Check-out---------------*/

//localhost:3000/currentAttendance
exports.currentAttendance = async(req,res)=>{
    try {
      const userId = parseInt(req.userId);

      // SQL query for user attendance
      let sql = ` SELECT c.checkin_time AS activity_time, 'Checked-in' 
                  AS activity_type
                  FROM employee_checkin AS c
                  WHERE DATE(c.checkin_time) = CURDATE() AND c.user_id = ${userId}
                  UNION ALL
                  SELECT c.checkout_time AS activity_time, 'Checked-out' AS activity_type
                  FROM employee_checkin AS c 
                  WHERE (DATE(c.checkout_time) = CURDATE() AND c.user_id = ${userId}) AND c.checkout_time IS NOT NULL 
                  UNION ALL
                  SELECT b.breakin_time AS activity_time, 'Breaked-in' AS activity_type
                  FROM employee_breakin AS b 
                  WHERE DATE(b.breakin_time) = CURDATE() AND b.user_id = ${userId}
                  UNION ALL
                  SELECT b.breakout_time AS activity_time, 'Breaked-out' AS activity_type
                  FROM employee_breakin AS b 
                  WHERE (DATE(b.breakout_time) = CURDATE() AND b.user_id = ${userId}) AND b.breakout_time IS NOT NULL
                  ORDER BY activity_time DESC;`
  
      let [attendanceResult] = await conn.query(sql);
      // console.log(attendanceResult);
  
      if(attendanceResult.length == 0){
        return sendResponse(res,200,"User not found")
      }
  
      let formattedResult = attendanceResult.map(row=>({
        name : `${row.fname} ${row.lname}`,
        activity : row.activity_type,
        time : row.activity_time? row.activity_time.toLocaleTimeString("en-US",{hour : '2-digit',minute : '2-digit'}) : null
      }))
    
      return sendResponse(res,200,"User Attendance Got Fetched Scuccessfully",formattedResult)
    } catch (error) {
      return sendResponse(res,500,"Internal Server Error")
    }
  }