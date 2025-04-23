const db = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");
const { getISTTime } = require("../helper/getISTTime");

exports.breakInTime = async (req, res) => {

    try{

        const userId = req.userId;
        
        //emp need to check in and not have to entry of checkout
        const empValidToBreakInQuery = `SELECT checkin_time AS checkedIn,checkout_time AS checkedOut FROM employee_checkin
                                        WHERE user_id = ${userId} AND DATE(checkin_time) = curdate();`

        //check emp on break 
        const empOnBreakQuery = `SELECT breakin_time AS breakInTime,breakout_time AS breakOutTime FROM employee_breakin 
                                where user_id = ${userId} AND DATE(breakin_time) = CURDATE()
                                order by breakin_time DESC
                                limit 1;`
        
        const [empOnBreakResult] = await db.query(empOnBreakQuery);


        const [empValidToBreakInResult] = await db.query(empValidToBreakInQuery);

        //check in true,check out false, check emp on break then can not break in
        if(empValidToBreakInResult[0].checkedIn !== null && empValidToBreakInResult[0].checkedOut == null
            && (empOnBreakResult.length == 0 || (empOnBreakResult[0]?.breakInTime !== null && empOnBreakResult[0]?.breakOutTime !== null))
        ){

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


exports.breakOutTime = async (req, res) => {
    try{
        const userId = req.userId;
        
        //check in true, check-out false
        const empValidQuery = `SELECT checkin_time AS checkedIn,checkout_time AS checkedOut FROM employee_checkin
                                WHERE user_id = ${userId} AND DATE(checkin_time) = curdate();`

        const [empValidResult] = await db.query(empValidQuery);

        //emp on break
        const empOnBreakQuery = `SELECT breakin_time AS breakInTime,breakout_time AS breakOutTime FROM employee_breakin 
                                where user_id = ${userId} AND DATE(breakin_time) = CURDATE()
                                order by breakin_time DESC
                                limit 1;`

        const [empOnBreakResult] = await db.query(empOnBreakQuery);

        //check check-in true , check-out false and break in true and break-out false
        if(empValidResult[0].checkedIn !== null && empValidResult[0].checkedOut == null &&
        empOnBreakResult[0].breakInTime !== null && empOnBreakResult[0].breakOutTime == null){
            
            const currentDateQuery = `SELECT CURRENT_TIMESTAMP() AS todayDate`
            const [currentDateResult] = await db.query(currentDateQuery);
            
            const currentTimestamp = getISTTime(currentDateResult[0].todayDate);


            const breakOutIdQuery = `SELECT id FROM employee_breakin 
                                    where user_id=${userId}
                                    order by id DESC limit 1`

            const [breakOutIdResult] = await db.query(breakOutIdQuery);
            const breakOutId = breakOutIdResult[0].id;

            const breakOutQuery = `UPDATE employee_breakin 
                                SET breakout_time = '${currentTimestamp}'
                                WHERE user_id = ${userId} AND id = ${breakOutId}`
                
            const [breakOutResult] = await db.query(breakOutQuery)

            sendResponse(res,200,"break out time inserted!")

        }
        else {
            sendResponse(res,400,"Something went wrong!")
        }

    }
    catch(err) {
        console.log("err at post break out time api!",err);
        sendResponse(res,500,"err at post break out time api!",err)
    }

}