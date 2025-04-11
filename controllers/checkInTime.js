const db = require("../config/db");
const { getISTTime } = require("../helper/getISTTime");
const { sendResponse } = require("../helper/sendResponse");


exports.checkInTime = async (req, res) => {
    try{
        
        const userId = parseInt(req.cookies.user_id);

        const empAlreadyCheckedInQuery = `SELECT checkin_time AS checkedIn FROM employee_checkin
                                          WHERE user_id = ${userId} AND DATE(checkin_time) = curdate();`


        const [empAlreadyCheckedInResult] = await db.query(empAlreadyCheckedInQuery);
        
        console.log("result",empAlreadyCheckedInResult[0]);

        if(empAlreadyCheckedInResult[0] == undefined){
            
            const checkInQuery = `INSERT INTO employee_checkin (user_id)
                                                    VALUES (${userId})`

            const [checkInResult] = await db.query(checkInQuery);

        const query1 = `select id from employee_leaves where user_id = ${userId} and date(leave_date) = curdate() and status = "approved"`

        const [id] = await db.query(query1)
      
        
        if(id.length != 0){
            console.log(id[0].id);
            const query23 = `update employee_leaves set status = "rejected" where user_id = ${userId} and date(leave_date) = curdate()`
            await db.query(query23) 
            console.log("id is",id);
        }

        sendResponse(res,200,"Check in time inserted!",checkInResult)
    }
    // catch(err) {
    //     console.log(err);
    //         sendResponse(res,200,"Check in time inserted!")
    //     }
        else {
            sendResponse(res,400,"Something went wrong!")
        }
        
    }
    catch(err) {
        console.log("err at post check in time api!",err);
        sendResponse(res,500,"err at post check in time api!",err)
    }
}