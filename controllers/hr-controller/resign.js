const db = require("../../config/db");
const { sendResponse } = require("../../helper/sendResponse");
const { sendMail } = require("../../config/mailer");
// const {dateFormat} = require('./hrFilter')

const resignInsert = async(req,res)=>{
    try {
        let data = req.body;
        let sql = `insert into employee_resign(user_id,employee_id,employee_name,contact,email,reason)values(?,?,?,?,?,?)`
        let [result] = await db.query(sql,[data.user_id,data.emp_id,data.emp_name,data.contact,data.email,data.reason])
        // console.log(result);
        sendResponse(res,200,"listing",result);

    } catch (error) {
        // console.log(error);
        sendResponse(res,500,"listing error",error);

    }
}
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
        sendMail(
            "parmita.upadhyay@esparkbizmail.com",
            "Resignation approved",
            `REsignation has been approved`,
            `<h1></h1>`
          );
          let sql2 = `update employee_bd set is_employee=0 where user_id=${user_id}`
          let [result2] = await db.query(sql2);
        sendResponse(res,200,"listing",result2);

    } catch (error) {
        sendResponse(res,500,"listing error",error);
        console.log(error);
        
    }
}

const resignSearchFilter = async(req,res)=>{
    try {
        let name = req.body;
        let sql = `select * from employee_resign where employee_name like '${name}%'`
        let [result] = await db.query(sql)
        sendResponse(res,200,"filter on name on employee resign list",result);

    } catch (error) {
        sendResponse(res,500,"filter on name on employee resign list error",error);
        
    }
}

dateFormat("02-04-2025");
function dateFormat(date){
//   console.log(date);
  let datestr = date
  if(datestr.search("/") != -1){
    let arr = datestr.split('/')
    // console.log(arr);
   let str = arr[2]+ "-" + arr[1]+ "-" +arr[0];
    // console.log(str);
    return str;
  }else if(datestr.search("-")){
    let arr = datestr.split('-')
    // console.log(arr);
   let  str = arr[2]+ "-" + arr[1]+ "-" +arr[0];
    // console.log(str);
    return str;
    
  }
  // console.log(datestr.search("-"));

}


const resignDateFilter = async(req,res)=>{
    try {
        let date = req.query.date
        let newdate = dateFormat(date)
        // console.log(newdate);
        
        let sql = `select * from employee_resign where resign_date like '${newdate}%'`
        let [result] = await db.query(sql)
        sendResponse(res,200,"filter on name on employee resign list",result);

    } catch (error) {
        sendResponse(res,500,"filter on name on employee resign list error",error);
        console.log(error);
        
    }
}


module.exports = {resignListing,resignApprove,resignSearchFilter,resignDateFilter,resignInsert}