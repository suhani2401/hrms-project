const con = require("../config/db");
const {sendResponse} = require("../helper/sendResponse");

exports.wfh = async (req,res) => {
    try{
        const user_id = req.userId

        const query1 = `select allowed_wfh from employee_bd where user_id = ${user_id}`
        const [wfhAllow] = await con.query(query1)

        sendResponse(res,200,'wfh data fetched successfully',wfhAllow)
    }
    catch(error){
        console.log(error);
        sendResponse(res,500,'error in fetching wfh data',error)
    }
}