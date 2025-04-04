const conn = require("../config/db");

const { sendResponse } = require("../helper/sendResponse");

/*---------------------Employee BirthDay------------------------------------ */

// localhost:3000/getBirthdayOfAll?page=1
exports.getBirthdayOfAll = async (req, res) => {
  try {
    const today = new Date();
    let formattedToday = today.toLocaleTimeString("en-GB",{day : '2-digit',month : 'short'})
    // console.log(formattedToday.split(',')[0]);

    // SQL query to get upcoming birthdays within the next 30 days
    let sql = `
      SELECT fname, lname, dept, DATE_FORMAT(dob, '%d %b') AS short_dob 
      FROM employee_bd
      WHERE (
          -- Finding current month's remaining birthdays
          (MONTH(dob) = MONTH(CURDATE()) AND DAY(dob) >= DAY(CURDATE()))
          
          -- Finding next month's birthdays within the next 30 days
          OR 
          (MONTH(dob) = MONTH(DATE_ADD(CURDATE(), INTERVAL 30 DAY)) 
          AND DAY(dob) <= DAY(DATE_ADD(CURDATE(), INTERVAL 30 DAY)))

          -- It will handle the result when year got changed from dec to jan.
          OR 
          (MONTH(CURDATE()) = 12 AND MONTH(dob) = 1)

          -- Condition for leap year birthday
          OR 
          (MONTH(dob) = 2 AND DAY(dob) = 29 AND NOT (YEAR(CURDATE()) % 4 = 0 
             AND (YEAR(CURDATE()) % 100 != 0 OR YEAR(CURDATE()) % 400 = 0)))
      )
      ORDER BY dob = CURDATE() DESC, MONTH(dob), DAY(dob)
      LIMIT 1 OFFSET ?;
    `;

    let page = parseInt(req.query.page) || 1;
    let offset = page - 1;

    let [result] = await conn.query(sql, [offset]);

    if (result.length === 0) {
      return sendResponse(res,200,"No upcoming birthdays",[])
    }
    
    let string;
    if(formattedToday.split(',')[0] == result[0].short_dob){
      string = "has a Birthday Today";
    }else{
      string = result[0].short_dob
    }

    let resData = {
      fname: result[0].fname,
      lname: result[0].lname,
      dept: result[0].dept,
      short_dob:  string,
      curr_date: today.toISOString().split("T")[0],
    };

    sendResponse(res,200,"Birthday fetched successfully",resData);
  } catch (error) {
    console.error("Error fetching birthdays:", error);
    sendResponse(res,500,"Internal Server Error")
  }
};