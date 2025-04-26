const db = require("../../config/db");
const { sendResponse } = require("../../helper/sendResponse");


// not used this one----------------------------------------------------------------------------------------
const filterName =async (req,res)=>{
    try {
      let name = req.body.name;
      // let date = req.body.date;
      console.log(name);
      // console.log(date);
      let sql = `select * from employee_bd where is_employee = 1 and  fname like '${name}%' or lname like '${name}%'`
     let [result] = await db.query(sql);
     console.log(result);
     if(result.length == 0){
        return sendResponse(res,200,'No Record Found')
     }
     sendResponse(res,200,"filtering through name done",result);
     
      // console.log(sql);
    } catch (error) {
     sendResponse(res,500,"filtering through name error",error);
      
    }
  }

dateFormat("02-04-2025");
function dateFormat(date){
  // console.log(date);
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

dateFormat("02/04/2025");

const filterDate = async(req,res)=>{
  try {

    let date = req.body.date;
 
    // console.log(date);
    let str =  dateFormat(date)
    //  console.log(str);
    let sql = `select * from employee_bd where is_employee is null and applied_on like '${str}%' `
    let [result] = await db.query(sql);

    sendResponse(res,200,"filtering through date done",result);
   
    // console.log(sql);
  } catch (error) {
    sendResponse(res,500,"filtering through date error",error);
    // console.log(error);
    
  }
}


const checkin = async(req,res)=>{
    try {
        const date = new Date().toJSON().slice(0, 10);
        console.log(date);
        let sql = `select c.user_id,e.fname,e.lname,c.checkin_time,c.checkout_time from employee_bd as e inner join employee_checkin as c on e.user_id = c.user_id where c.checkin_time like '${date}%' and c.checkout_time is null`
        let [result,index] = await db.query(sql);
        console.log(result);
        sendResponse(res,200,"filtering through date done",{
        result:result,
        date:date
    });

    } catch (error) {
        console.log(error);
   sendResponse(res,500,"filtering through date error",error);
   
    }
}
const checkout = async(req,res)=>{
    try {
        const date = new Date().toJSON().slice(0, 10);
        console.log(date);
        let sql = `select c.user_id,e.fname,e.lname,c.checkin_time,c.checkout_time from employee_bd as e inner join employee_checkin as c on e.user_id = c.user_id where c.checkin_time like '${date}%' and c.checkout_time is not null`
        let [result,index] = await db.query(sql);
        console.log(result);
    sendResponse(res,200,"filtering through date done",{
        result:result,
        date:date
    });

    } catch (error) {
        console.log(error);
   sendResponse(res,500,"filtering through date error",error);
   
    }
}

const breakout = async(req,res)=>{
    try {
        const date = new Date().toJSON().slice(0, 10);
        console.log(date);
        let sql = `select b.user_id,e.fname,e.lname,b.breakin_time,b.breakout_time from employee_bd as e inner join employee_breakin as b on e.user_id = b.user_id where b.breakin_time like '${date}%' and b.breakout_time is null`
        let [result,index] = await db.query(sql);
        console.log(result);
        sendResponse(res,200,"filtering through date done",{
            result:result,
            date:date
        });

    } catch (error) {
        console.log(error);
        sendResponse(res,500,"filtering through date error",error);
   
    }
}


const onDate = async(req,res)=>{
    try {
        let date = req.query.date;
        let str = dateFormat(date);
        // const date = new Date().toJSON().slice(0, 10);
        console.log(date);
        let sql = `select c.user_id,e.fname,e.lname,c.checkin_time,c.checkout_time from employee_bd as e inner join employee_checkin as c on e.user_id = c.user_id where c.checkin_time like '${str}%'`
        let [result,index] = await db.query(sql);
        console.log(result);
        sendResponse(res,200,"filtering through date done",{
        result:result,
        date:date
    });

    } catch (error) {
        console.log(error);
        sendResponse(res,500,"filtering through date error",error);
   
    }
}


const onCommentName = async(req,res)=>{
    try {
        let name = req.query.name;
        // let str = dateFormat(date);
        // const date = new Date().toJSON().slice(0, 10);
        // console.log(date);
        let sql = `select c.user_id,e.fname,e.lname,c.id as comment_id ,c.comment,c.comment_at  from employee_bd as e inner join employee_comments as c on e.user_id = c.user_id where e.fname like '${name}%' or e.lname like '${name}%'`
        let [result,index] = await db.query(sql);
        console.log(result);
        sendResponse(res,200,"filtering through date done",{
        result:result
      
    });

    } catch (error) {
        console.log(error);
        sendResponse(res,500,"filtering through date error",error);
   
    }
}

module.exports = {filterDate,filterName,checkin,checkout,breakout,onDate,onCommentName,dateFormat}