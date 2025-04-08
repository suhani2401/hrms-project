const db = require("../../config/db");
const { sendResponse } = require("../../helper/sendResponse");
// const { sendMail } = require("../../config/mailer");
const { cloud } = require("../../config/cloudinary");
 

// get leaves information of each user in that year
const leaveData = async(req,res)=>{
try {   
        let year = req.query.year;
        let queryapp = `select employee_bd.user_id,employee_bd.fname,employee_bd.lname,employee_leaves.id as leave_id,employee_leaves.leave_type,employee_leaves.leave_reason,DATE_FORMAT(employee_leaves.date, '%d/%m/%Y') as date,employee_leaves.status from employee_bd inner join employee_leaves on employee_bd.user_id = employee_leaves.user_id where employee_leaves.status='approved' and employee_leaves.date like '${year}%'`
        let [result1,index1] = await db.query(queryapp);

        let querypending = `select employee_bd.user_id,employee_bd.fname,employee_bd.lname,employee_leaves.id as leave_id,employee_leaves.leave_type,employee_leaves.leave_reason,DATE_FORMAT(employee_leaves.date, '%d/%m/%Y') as date,employee_leaves.status from employee_bd inner join employee_leaves on employee_bd.user_id = employee_leaves.user_id where employee_leaves.status='pending' and employee_leaves.date like '${year}%'`
        let [result2,index2] = await db.query(querypending);
        console.log(result2);
        let queryreject = `select employee_bd.user_id,employee_bd.fname,employee_bd.lname,employee_leaves.id as leave_id,employee_leaves.leave_type,employee_leaves.leave_reason,DATE_FORMAT(employee_leaves.date, '%d/%m/%Y') as date,employee_leaves.status from employee_bd inner join employee_leaves on employee_bd.user_id = employee_leaves.user_id where employee_leaves.status='rejected' and employee_leaves.date like '${year}%'`

        let [result3] = await db.query(queryreject)
        sendResponse(res,200,"leaves data retrieved",{
        approved : result1,
        pending : result2,
        rejected : result3
    })
} catch (error) {
    console.log(error);
    sendResponse(res,500,"leaves data not retrieved",error)
}
}
const birthdays = async(req,res)=>{
    try {
        let month = req.query.month;
        let query = `select user_id,emp_id,fname,lname,DATE_FORMAT(dob, '%d/%m/%Y') as dob ,dept from employee_bd where dob like '%-${month}-%'`
        let [result,index] = await db.query(query);
        sendResponse(res,500,"birthdays retrieved",result)
    } catch (error) {
        sendResponse(res,500,"birthdays not retrieved",error)
    }
}


module.exports = { leaveData,birthdays }