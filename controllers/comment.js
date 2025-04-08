const db = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");


exports.addComment = async (req, res) => {

    try{
        
        const userId = parseInt(req.cookies.user_id);
        const {data} = req.body;
        
        const commentQuery = `INSERT INTO employee_comments (user_id,comment)
                                            VALUES(${userId},'${data}')`

        const [commentResult] = await db.query(commentQuery)                                 

        sendResponse(res,200,"comment inserted!")
    }
    catch(err) {
        console.log("err at comment insert api!");
        sendResponse(res,500,"err at comment insert api!",err)
    }

}

exports.getComments = async(req, res) => {

    try{
        const userId = parseInt(req.cookies.user_id);
        const d = new Date();
        const date = d.getDate();
        const month = d.getMonth()+1;
        const year = d.getFullYear();

        const commentQuery = `SELECT comment from employee_comments 
                              WHERE user_id=${userId} AND DAY(comment_at) = ${date} AND MONTH(comment_at) = ${month} AND YEAR(comment_at) = ${year}
                              order by comment_at DESC`

        const [commentResult] = await db.query(commentQuery)                                 

        //console.log(commentResult);

        sendResponse(res,200,"comment fetched sucessfully!",commentResult)
    }
    catch(err) {
        console.log("err at post comment fetch api!");
        sendResponse(res,500,"err at post comment fetch api!",err)
    }

}