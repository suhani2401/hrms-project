const db = require("../../config/db");
const { sendResponse } = require("../../helper/sendResponse");
// const { sendMail } = require("../../config/mailer");
const { cloud } = require("../../config/cloudinary");
 
function getMonth(month){
    switch(month){
        case 'January' : return '01';
        case 'February' : return '02';
        case 'March' : return '03';
        case 'April' : return '04';
        case 'May' : return '05';
        case 'June' : return '06';
        case 'July' : return '07';
        case 'August' : return '08';
        case 'September' : return '09';
        case 'October' : return 10;
        case 'November' : return 11;
        case 'December' : return 12;
        default : return -1;
    }
}
// get leaves information of each user in that year
const leaveData = async(req,res)=>{
try {   
    // console.log("entered leave data");
        // console.log(req.body);
        let year = req.body.data.year;
        let month = req.body.data.month;
        let ip_date = req.body.data.date;

        if(ip_date.length == 1){
            ip_date = `0${ip_date}`;
        }
        
        let numMonth = getMonth(month);
        let date = `${year}-${numMonth}-${ip_date}`
        console.log(date);
        let queryapp = `select employee_bd.emp_id, employee_bd.user_id,employee_bd.fname,employee_bd.lname,employee_leaves.id as leave_id,employee_leaves.leave_type,employee_leaves.leave_reason,DATE_FORMAT(employee_leaves.leave_date, '%d/%m/%Y') as date,employee_leaves.status, employee_leaves.is_half from employee_bd inner join employee_leaves on employee_bd.user_id = employee_leaves.user_id where employee_leaves.status='approved' and employee_leaves.leave_date like '${date}%'`
        let [result1,index1] = await db.query(queryapp);

        let querypending = `select  employee_bd.emp_id, employee_bd.user_id,employee_bd.fname,employee_bd.lname,employee_leaves.id as leave_id,employee_leaves.leave_type,employee_leaves.leave_reason,DATE_FORMAT(employee_leaves.leave_date, '%d/%m/%Y') as date,employee_leaves.status, employee_leaves.is_half from employee_bd inner join employee_leaves on employee_bd.user_id = employee_leaves.user_id where employee_leaves.status='pending' and employee_leaves.leave_date like '${date}%'`
        let [result2,index2] = await db.query(querypending);

        // console.log(result2);

        let queryreject = `select  employee_bd.emp_id, employee_bd.user_id,employee_bd.fname,employee_bd.lname,employee_leaves.id as leave_id,employee_leaves.leave_type,employee_leaves.leave_reason,DATE_FORMAT(employee_leaves.leave_date, '%d/%m/%Y') as date,employee_leaves.status, employee_leaves.is_half from employee_bd inner join employee_leaves on employee_bd.user_id = employee_leaves.user_id where employee_leaves.status='rejected' and employee_leaves.leave_date like '${date}%'`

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

const listing_leave_hr = async(req,res)=>{
    try {   
        // console.log("entered leave data");
            // console.log(req.body);
            // let year = req.body.data.year;
            // let month = req.body.data.month;
            // let ip_date = req.body.data.date;
    
            // if(ip_date.length == 1){
            //     ip_date = `0${ip_date}`;
            // }
            
            // let numMonth = getMonth(month);
            // let date = `${year}-${numMonth}-${ip_date}`
            // console.log(date);
            let queryapp = `select employee_bd.emp_id, employee_bd.user_id,employee_bd.fname,employee_bd.lname,employee_leaves.id as leave_id,employee_leaves.leave_type,employee_leaves.leave_reason,DATE_FORMAT(employee_leaves.leave_date, '%d/%m/%Y') as date,employee_leaves.status, employee_leaves.is_half  from employee_bd inner join employee_leaves on employee_bd.user_id = employee_leaves.user_id where employee_leaves.status='approved'`
            let [result1,index1] = await db.query(queryapp);
    
            let querypending = `select  employee_bd.emp_id, employee_bd.user_id,employee_bd.fname,employee_bd.lname,employee_leaves.id as leave_id,employee_leaves.leave_type,employee_leaves.leave_reason,DATE_FORMAT(employee_leaves.leave_date, '%d/%m/%Y') as date,employee_leaves.status, employee_leaves.is_half,employee_leaves.is_canceled  from employee_bd inner join employee_leaves on employee_bd.user_id = employee_leaves.user_id where employee_leaves.status='pending' and employee_leaves.is_canceled = 0`
            let [result2,index2] = await db.query(querypending);
    
            console.log(result2);
    
            let queryreject = `select  employee_bd.emp_id, employee_bd.user_id,employee_bd.fname,employee_bd.lname,employee_leaves.id as leave_id,employee_leaves.leave_type,employee_leaves.leave_reason,DATE_FORMAT(employee_leaves.leave_date, '%d/%m/%Y') as date,employee_leaves.status, employee_leaves.is_half  from employee_bd inner join employee_leaves on employee_bd.user_id = employee_leaves.user_id where employee_leaves.status='rejected'`
    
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
        // console.log(req.body.data.month); 
        let month = req.body.data.month;
        let numMonth = getMonth(month);
        let ip_date = req.body.data.date;

        if(ip_date.length == 1){
            ip_date = `0${ip_date}`;
        }

        // let year = req.body.data.year;
          let date = `-${numMonth}-${ip_date}`
        let query = `select user_id,emp_id,fname,lname,DATE_FORMAT(dob, '%d/%m/%Y') as dob ,dept from employee_bd where dob like '%${date}%'`
        // console.log(query);
        let [result,index] = await db.query(query);
        sendResponse(res,200,"birthdays retrieved",result)
    } catch (error) {
        sendResponse(res,500,"birthdays not retrieved",error)
        // console.log(error);
    }
}


module.exports = { leaveData,birthdays,listing_leave_hr }