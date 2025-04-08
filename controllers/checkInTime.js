const db = require("../config/db");
const { getISTTime } = require("../helper/getISTTime");
const { sendResponse } = require("../helper/sendResponse");


exports.checkInTime = async (req, res) => {
    try{
        
        const userId = parseInt(req.cookies.user_id);

        let currentDate = new Date();
        let currentTimestamp = getISTTime(currentDate);

        const checkInQuery = `INSERT INTO employee_checkin (user_id)
                                                    VALUES (${userId})`

        const [checkInResult] = await db.query(checkInQuery);
                
        const breakInQuery = `INSERT INTO employee_breakin (user_id,breakout_time)
                                                    VALUES (${userId},'${currentTimestamp}')`

        const [breakInResult] = await db.query(breakInQuery);

        sendResponse(res,200,"Check in time inserted!")
    }
    catch(err) {
        console.log("err at post check in time api!");
        sendResponse(res,500,"err at post check in time api!",err)
    }
}