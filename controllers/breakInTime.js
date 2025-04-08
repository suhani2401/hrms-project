const db = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");


exports.breakInTime = async (req, res) => {

    try{

        const userId = parseInt(req.cookies.user_id);

        const breakInQuery = `INSERT INTO employee_breakin (user_id)
                                                    VALUES (${userId})`

        const [breakInResult] = await db.query(breakInQuery);
                
        sendResponse(res,200,"Break in time inserted!");

    }
    catch(err) {
        console.log("err at post break in time api!");
        sendResponse(res,500,"err at post break in time api!",err)
    }

}