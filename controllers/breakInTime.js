const db = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");


exports.breakInTime = async (req, res) => {

    try{

        //const userId = parseInt(req.cookies.user_id);
        const userId = req.userId;
        console.log("user id",userId);
        
        const empValidToBreakInQuery = `SELECT checkin_time AS checkedIn,checkout_time AS checkedOut FROM employee_checkin
                                        WHERE user_id = ${userId} AND DATE(checkin_time) = curdate();`

        const [empValidToBreakInResult] = await db.query(empValidToBreakInQuery);

        if(empValidToBreakInResult[0].checkedIn !== null && empValidToBreakInResult[0].checkedOut == null){

            const breakInQuery = `INSERT INTO employee_breakin (user_id)
                                                    VALUES (${userId})`

            const [breakInResult] = await db.query(breakInQuery);
                    
            sendResponse(res,200,"Break in time inserted!");

        }
        else {
            sendResponse(res,400,"Something went wrong!")
        }

    }
    catch(err) {
        console.log("err at post break in time api!",err);
        sendResponse(res,500,"err at post break in time api!",err)
    }

}