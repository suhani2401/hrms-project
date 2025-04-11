const db = require("../config/db");
const { getISTTime } = require("../helper/getISTTime");
const { sendResponse } = require("../helper/sendResponse");


exports.checkOutTime = async (req,res) => {

    try{

        //const userId = parseInt(req.cookies.user_id);
        const userId = req.userId;
        //if user forgot to checkout
        const checkOutTime = req.body.data;

        const empAlreadyCheckOutQuery = `SELECT checkout_time AS checkedOut FROM employee_checkin
                                        WHERE user_id = ${userId} AND DATE(checkout_time) = curdate();`

        const [empAlreadyCheckOutResult] = await db.query(empAlreadyCheckOutQuery);
        
        if(empAlreadyCheckOutResult[0] == undefined){

            const currentDateQuery = `SELECT CURRENT_TIMESTAMP() AS todayDate`
            const [currentDateResult] = await db.query(currentDateQuery);
            
            const currentTimestamp = getISTTime(currentDateResult[0].todayDate);

            
            //console.log("check out time is here by fronted",checkOutTime);

            const checkOutIdQuery = `SELECT checkin_time AS checkIn,id FROM employee_checkin 
                                    where user_id=${userId} AND checkout_time IS NULL
                                    order by checkin_time
                                    limit 1`

            const [checkOutIdResult] = await db.query(checkOutIdQuery);

            const checkOutId = checkOutIdResult[0]?.id;
            
            let checkOutQuery;
            if(checkOutTime == undefined){
                //normal case
                checkOutQuery = `UPDATE employee_checkin 
                                SET checkout_time = '${currentTimestamp}'
                                WHERE user_id = ${userId} AND id = ${checkOutId}`
            }
            else{
                //if user forgot to check out
                const checkInTimeArray = getISTTime(checkOutIdResult[0].checkIn).split(' ');
                const checkInDate = checkInTimeArray[0];
                const checkInTime = checkInTimeArray[1].split(':');
                const checkInHour = parseInt(checkInTime[0]);
                const checkInMinute = parseInt(checkInTime[1]);

                const splitCheckOutTime = checkOutTime.split(' ');
                const splitTime = splitCheckOutTime[0].split(':');

                const meridiem = splitCheckOutTime[1];
                const meridiemInLower = meridiem.toLowerCase();
                let checkOutHour = parseInt(splitTime[0]);
                let checkOutMinute = parseInt(splitTime[1]);

                if(checkOutMinute < 10) {
                    checkOutMinute = '0' + checkOutMinute;
                }
                let checkOutTimeStamp;
                if(meridiemInLower == 'am'){
                    if(checkOutHour < 10){
                        checkOutHour = '0' + checkOutHour;
                    }
                    checkOutTimeStamp = checkInDate + ' ' + checkOutHour +':'+ checkOutMinute +':' + '00';
                }
                else{
                    checkOutHour = checkOutHour + 12;
                    checkOutTimeStamp = checkInDate + ' ' + checkOutHour +':'+ checkOutMinute + ':' + '00';
                }

                let invalidTime = false;
                if(parseInt(checkOutHour) <= checkInHour){
                    if(checkOutHour == checkInHour){
                        if(parseInt(checkOutMinute) < checkInMinute){
                            invalidTime = true;
                        }
                    }
                    else{
                        invalidTime = true;
                    }
                }

                checkOutQuery = `UPDATE employee_checkin 
                                    SET checkout_time = '${checkOutTimeStamp}'
                                    WHERE user_id = ${userId} AND id = ${checkOutId}`

                if(invalidTime == true){
                    //sendResponse(res,400,"Check-out Time Not Valid!")
                    checkOutQuery = ' '
                }
            }

            const [checkOutResult] = await db.query(checkOutQuery);

            sendResponse(res,200,"Check out time inserted!")
        }
        else {
            sendResponse(res,400,"Something went wrong!")
        }
    }
    catch(err) {
        console.log("err at post check out time api!",err);
        sendResponse(res,500,"err at post check out time api!",err)
    }

}