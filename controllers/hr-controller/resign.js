const db = require("../../config/db");
const { sendResponse } = require("../../helper/sendResponse");
const  sendMail  = require("../nodemailer");
// const {dateFormat} = require('./hrFilter')

const resignInsert = async (req, res) => {
    try {
        let data = req.body;
        // let user_id = req.cookies.user_id;
        let user_id = req.userId
        console.log(data);

        let sql = `insert into employee_resign(user_id,employee_id,employee_name,contact,email,reason,is_applied)values(?,?,?,?,?,?,?)`
        let [result] = await db.query(sql, [user_id, data.emp_id, data.emp_name, data.contact, data.email, data.reason,1])
        console.log(result);
        sendResponse(res, 200, "Insert into resignation", result);

    } catch (error) {
        console.log(error);
        sendResponse(res, 500, "insert into resignation error", error);

    }
}
const resignListing = async (req, res) => {
    try {
        console.log("inside resign listing");
        
        let sql = `select * from employee_resign where is_approve is null`
        let [result] = await db.query(sql);
        if(result.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        sendResponse(res, 200, "listing of resign", result);
        // console.log(result);
    } catch (error) {
        console.log(error);
        sendResponse(res, 500, "Resign listing ", error);

    }
}

const resignApprove = async (req, res) => {
    try {
        // let action = req.query.action;
        console.log(req.body);

        let subject = "Resignation Approved";

        let name = req.body.data.name;
        
        let html = `
        <p style="font-weight: 600; text-transform: capitalize; font-size: 1.3em;">Dear ${name},</p>
        
        <p style="font-size: 1.3em; text-align: justify;">We acknowledge and accept your resignation. Wishing you success and growth in your future endeavors.</p>`;
        
        // let user_id = req.body;
        let sql = `update employee_resign set is_approve=1 where id=${req.body.data.id}`
        let [result] = await db.query(sql)
        sendMail(
            `${req.body.data.email}`,
            subject,
            html
        );
        let sql2 = `update employee_bd set is_employee=0 where user_id=${req.body.data.user_id}`
        let [result2] = await db.query(sql2);
        sendResponse(res, 200, "listing", result2);

    } catch (error) {
        sendResponse(res, 500, "listing error", error);
        console.log(error);

    }
}

const resignReject = async(req,res)=>{
    try {
        // let action = req.query.action;
        console.log(req.body);

        let subject = "Resignation Rejected";

        let name  = req.body.data.name;

        let html = `<p style="font-weight: 600; text-transform: capitalize; font-size: 1.3em;">Dear ${name},</p>
        
        <p style="font-size: 1.3em; text-align: justify;">Your resignation has  been reviewed, but we are unable to accept it at this time due to current business requirements.</p>
        <p style="font-size: 1.3em; text-align: justify;">Please contact your manager to discuss the further steps.</p>`;
        
        // let user_id = req.body;
        let sql = `update employee_resign set is_approve=0, is_applied = 0 where id=${req.body.data.id}`
        let [result] = await db.query(sql)
        sendMail(
            `${req.body.data.email}`,
            subject,
            html
        );
        let sql2 = `update employee_bd set is_employee=1 where user_id=${req.body.data.user_id}`
        let [result2] = await db.query(sql2);
        sendResponse(res, 200, "Resigm reject", result);

    } catch (error) {
        sendResponse(res, 500, "Resign reject error", error);
        console.log(error);

    }
}

const resignSearchFilter = async (req, res) => {
    try {
        let {name} = req.body;
        console.log("Name is ",req.body);
        let sql = `select * from employee_resign where employee_name like '%${name}%' and is_approve is null`
        console.log(sql);
        let [result] = await db.query(sql)
        if(result.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        sendResponse(res, 200, "filter on name on employee resign list", result);

    } catch (error) {
        sendResponse(res, 500, "filter on name on employee resign list error", error);

    }
}

const resignDateFilter = async (req, res) => {
    try {
        let {date} = req.body
        console.log("Date is",date);
        let sql = `select * from employee_resign where resign_date like '${date}%' and is_approve is null`
        // console.log(sql);
        let [result] = await db.query(sql)
        if(result.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        sendResponse(res, 200, "filter on name on employee resign list", result);

    } catch (error) {
        sendResponse(res, 500, "filter on name on employee resign list error", error);
        console.log(error);

    }
}

const basicInforesignation = async (req, res) => {
    try {
        // let user_id = req.cookies.user_id;
        let user_id = req.userId;
        let query = `select emp_id,fname,lname,phone,email from employee_bd where user_id = ${user_id}`;
        let [result] = await db.query(query);
      
        sendResponse(res, 200, "basic info fetched for resignaion", result);

    } catch (error) {
        sendResponse(res, 500, "error fetching basic of resignation", error);

    }
}

const resignationApplied = async (req,res)=>{
    try {
        // let use_id = req.cookies.user_id;
        let use_id = req.userId;
        let query = `select * from employee_resign where user_id = ${use_id} and is_applied = 1`;
        const [result] = await db.query(query);
        console.log(result);
        
        sendResponse(res,200,"resignation applied",result)

    } catch (error) {
        console.log(error);
        
        sendResponse(res,500,"error while fetching resignation",error)
    }
}
module.exports = { resignListing, resignApprove, resignSearchFilter, resignDateFilter, resignInsert, basicInforesignation ,resignReject ,resignationApplied}