const db = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");


exports.comment = async (req, res) => {

    try{
        
        const {userId} = req.params;
        const {comment} = req.body;
        
        const commentQuery = `INSERT INTO employee_comments (user_id,comment)
                                            VALUES(${userId},'${comment}')`

        const [commentResult] = await db.query(commentQuery)                                 

        sendResponse(res,200,"comment inserted!")
    }
    catch(err) {
        console.log("err at post comment api!");
        sendResponse(res,500,"err at post comment api!",err)
    }

}