const db = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");


exports.breakOutTime = async (req, res) => {

    try{
        
        const currentDate = new Date(); 
        const date = new Date().toJSON().slice(0, 10);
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
        const breakOutTimestamp = date + ' ' + time;

        const {userId} = req.params;

        const breakOutIdQuery = `SELECT id FROM employee_breakin 
                                where user_id=${userId}
                                order by id DESC limit 1`

        const [breakOutIdResult] = await db.query(breakOutIdQuery);
        const checkOutId = breakOutIdResult[0].id;

        const breakOutQuery = `UPDATE employee_breakin 
                               SET breakout_time = '${breakOutTimestamp}'
                               WHERE user_id = ${userId} AND id = ${checkOutId}`
            
        const [breakOutResult] = await db.query(breakOutQuery)
                
        

        sendResponse(res,200,"break out time inserted!")

    }
    catch(err) {
        console.log("err at post break out time api!");
        sendResponse(res,500,"err at post break out time api!",err)
    }

}