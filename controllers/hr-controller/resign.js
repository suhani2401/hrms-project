const db = require("../../config/db");
const { sendResponse } = require("../../helper/sendResponse");
const { sendMail } = require("../../config/mailer");



const resignListing = async(req,res)=>{
    try {
        let sql = `select * from employee_resign where is_approved is null`
        let [result] = await db.query(sql);
        sendResponse(res,200,"listing",result);
        // console.log(result);
    } catch (error) {
        // console.log(error);
        sendResponse(res,500,"listing error",error);

    }
}

const resignApprove = async(req,res)=>{
    try {
        let action = req.query.action;
        let user_id = req.query.id;
        let sql = `update employee_resign set is_approve='${action}' where user_id=${user_id}`
        let [result] = await db.query(sql)
        sendResponse(res,200,"listing",result);

    } catch (error) {
        sendResponse(res,500,"listing error",error);
        console.log(error);
        
    }
}

const resignSearch = async(req,res)=>{
    try {
        let name = req.body;
        let sql = `select * from employee_resign where employee_name like '${name}%'`
        let [result] = await db.query(sql)
    } catch (error) {
        
    }
}

module.exports = {resignListing,resignApprove}