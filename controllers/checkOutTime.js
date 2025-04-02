const db = require("../config/db");
const { getISTTime } = require("../helper/getISTTime");
const { sendResponse } = require("../helper/sendResponse");


exports.checkOutTime = async (req,res) => {

    try{

        let currentDate = new Date();
        let currentTimestamp = getISTTime(currentDate);

        const {userId} = req.params;

        const checkOutIdQuery = `SELECT id FROM employee_checkin 
                            where user_id=${userId}
                            order by id DESC limit 1`

        const [checkOutIdResult] = await db.query(checkOutIdQuery);

        const checkOutId = checkOutIdResult[0].id;

        const checkOutQuery = `UPDATE employee_checkin 
                               SET checkout_time = '${currentTimestamp}'
                               WHERE user_id = ${userId} AND id = ${checkOutId}`
            
        const [checkOutResult] = await db.query(checkOutQuery);

        sendResponse(res,200,"Check out time inserted!")
    }
    catch(err) {
        console.log("err at post check out time api!",err);
        sendResponse(res,500,"err at post check out time api!",err)
    }

}