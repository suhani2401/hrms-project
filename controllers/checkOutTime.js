const db = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");


exports.checkOutTime = async (req,res) => {

    try{

        const currentDate = new Date(); 
        const date = new Date().toJSON().slice(0, 10);
        let currentDay = currentDate.getDate();
        let currentMonth = currentDate.getMonth()+1;
        let currentHour = currentDate.getHours();
        let currentMinute = currentDate.getMinutes();
        let currentSecond = currentDate.getSeconds();

        if(currentHour < 10){
            currentHour = '0'+currentHour;
        }
        if(currentMinute < 10){
            currentMinute = '0'+currentMinute;
        }
        if(currentSecond < 10){
            currentSecond = '0'+currentSecond;
        }

        const time = currentHour+":"+currentMinute+":"+currentSecond;
        const checkOutTimestamp = date + ' ' + time;
        
        const {userId} = req.params;

        const checkOutIdQuery = `SELECT id FROM employee_checkin 
                            where user_id=${userId}
                            order by id DESC limit 1`

        const [checkOutIdResult] = await db.query(checkOutIdQuery);

        const checkOutId = checkOutIdResult[0].id;

        const checkOutQuery = `UPDATE employee_checkin 
                               SET checkout_time = '${checkOutTimestamp}'
                               WHERE user_id = ${userId} AND id = ${checkOutId}`
            
        const [checkOutResult] = await db.query(checkOutQuery);

        const checkBreakTimeQuery = `SELECT DAY(breakin_time) AS dayList,user_id FROM employee_breakin 
                                WHERE user_id = ${userId} && DAY(breakin_time) = ${currentDay} AND MONTH(breakin_time) = ${currentMonth};`

        const [checkBreakTimeResult] = await db.query(checkBreakTimeQuery)
        console.log("checkBreakTime length",checkBreakTimeResult.length);
                
        if(checkBreakTimeResult.length == 0){
            const breakInQuery = `INSERT INTO employee_breakin (user_id,breakout_time)
                                                    VALUES (${userId},'${checkOutTimestamp}')`

            const [breakInResult] = await db.query(breakInQuery);
            console.log(breakInResult);
        }
        sendResponse(res,200,"Check out time inserted!")
    }
    catch(err) {
        console.log("err at post check out time api!");
        sendResponse(res,500,"err at post check out time api!",err)
    }

}