const conn = require("../config/db");

const { sendResponse } = require("../helper/sendResponse");

/*---------------------Employee BirthDay------------------------------------ */

// localhost:3000/getBirthdayOfAll?page=1
exports.getBirthdayOfAll = async (req, res) => {
  try {
    const today = new Date();
    let formattedToday = today.toLocaleTimeString("en-IN",{day : '2-digit',month : 'short'})
    // console.log(formattedToday.split(',')[0]);

    let sqlCnt = `SELECT count(*) as sqlCnt FROM employee_bd WHERE (
        (MONTH(dob) = MONTH(CURDATE()) AND DAY(dob) >= DAY(CURDATE()))
        OR (MONTH(dob) = MONTH(DATE_ADD(CURDATE(), INTERVAL 30 DAY)) 
        AND DAY(dob) <= DAY(DATE_ADD(CURDATE(), INTERVAL 30 DAY)))
        OR (MONTH(CURDATE()) = 12 AND MONTH(dob) = 1)
        OR (MONTH(dob) = 2 AND DAY(dob) = 29 AND NOT (YEAR(CURDATE()) % 4 = 0 
        AND (YEAR(CURDATE()) % 100 != 0 OR YEAR(CURDATE()) % 400 = 0))));`;

    let [countResult] = await conn.query(sqlCnt);
    let totalBirthday = countResult[0].sqlCnt;
    // console.log(totalBirthday);

    // SQL query to get upcoming birthdays within the next 30 days
    let sql = `
                  SELECT 
                e.user_id, 
                e.fname, 
                e.lname,
                e.dept,
                DATE_FORMAT(e.dob, '%d %b') AS short_dob,
                d.profile_pic
            FROM (
                SELECT 
                    user_id,
                    fname,
                    lname,
                    dept,
                    dob,
                    -- Calculate next birthday in current or next year
                    CASE
                        WHEN DATE_FORMAT(dob, '%m-%d') >= DATE_FORMAT(CURDATE(), '%m-%d')
                            THEN STR_TO_DATE(CONCAT(YEAR(CURDATE()), '-', DATE_FORMAT(dob, '%m-%d')), '%Y-%m-%d')
                        ELSE STR_TO_DATE(CONCAT(YEAR(CURDATE()) + 1, '-', DATE_FORMAT(dob, '%m-%d')), '%Y-%m-%d')
                    END AS next_birthday
                FROM employee_bd
            ) e
            LEFT JOIN employee_documents d ON e.user_id = d.user_id
            WHERE 
                -- Handle Feb 29 in non-leap years
                NOT (MONTH(e.dob) = 2 AND DAY(e.dob) = 29 AND DAY(LAST_DAY(CONCAT(YEAR(CURDATE()), '-02-01'))) < 29)
            
            ORDER BY e.next_birthday ASC, e.user_id ASC  -- Ensures unique ordering
            LIMIT 1 OFFSET ?;

    `;

    let page = parseInt(req.query.page) ||1;
    // console.log("Birthday QUERY IS ",req.query)
    // console.log("pAGE IS",page);
    let offset = page - 1 % totalBirthday;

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
      user_id: result[0].user_id,
      fname: result[0].fname,
      lname: result[0].lname,
      dept: result[0].dept,
      short_dob:  string,
      profile_pic : result[0].profile_pic,
      curr_date: today.toISOString().split("T")[0],
      totalBirthday,
    };
    // console.log(resData);

    sendResponse(res,200,"Birthday fetched successfully",resData);
  } catch (error) {
    console.error("Error fetching birthdays:", error);
    sendResponse(res,500,"Internal Server Error")
  }
};