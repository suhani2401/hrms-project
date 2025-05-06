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
    //console.log(countResult[0])
    let totalBirthday = countResult[0].sqlCnt;
    // console.log(totalBirthday);
    if(countResult[0].sqlCnt > 0){
    //  console.log("here")

      let sql = `select employee_bd.user_id, employee_bd.fname, employee_bd.lname,employee_bd.dept,
                DATE_FORMAT (employee_bd.dob, '%d %b') AS short_dob, employee_documents.profile_pic from 
                employee_bd left join employee_documents on employee_bd.user_id = employee_documents.user_id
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
        ORDER BY dob = CURDATE() DESC, MONTH(dob), DAY(dob) ,employee_bd.user_id limit 1 offset ?;
  
      `;
  
      let page = parseInt(req.query.page) ||1;
      // console.log("Birthday QUERY IS ",req.query)
//console.log("pAGE IS",page-1);
      let p = page -1;
      let offset = p % totalBirthday;
     // console.log(offset)
  
      let [result] = await conn.query(sql, [offset]);
      console.log("ressssssssssssss",result)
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
      console.log(".......................",resData)
      sendResponse(res,200,"Birthday fetched successfully",resData);
    }else{
      sendResponse(res,200,"No Birthdays for this month","No Upcoming Birthdays for this month");

    }
    // SQL query to get upcoming birthdays within the next 30 days
    // console.log(resData);

  } catch (error) {
    console.error("Error fetching birthdays:", error);
    sendResponse(res,500,"Internal Server Error")
  }
};