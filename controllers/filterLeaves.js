const conn = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");

/*----------------------------Search Section of Filter Leaves-------------------------------- */
exports.filterLeavesType = async(req,res)=>{
    // const {userId,leaveType} = req.body;
    const userId = req.cookies.user_id;
    const {leave_type} = req.body;
    console.log(userId,leave_type);
    try {
        let sql = `select * from employee_leaves where user_id = ${userId} and leave_type like '%${leave_type}%'`
        // console.log(sql);
        let [leaveTypeResult] = await conn.query(sql);

        if(leaveTypeResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Leave Type filtered Scuccessfully",leaveTypeResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}

exports.filterLeavesDuration = async(req,res)=>{
    // const {userId, durationType} = req.body;
    // console.log(userId,durationType);
    const userId = req.cookies.user_id;
    const {durationType} = req.body;
    console.log(userId,durationType);
    try {
        let sql ;
        if(durationType == 'duration'){
            sql = `select * from employee_leaves where user_id = ${userId} ;`
        }
        else if(durationType == 'thismonth'){
            sql = `select * from employee_leaves where user_id = ${userId} and month(leave_date) = month(curdate());`
        }
        else if(durationType == 'last30days'){
            sql = `select * from employee_leaves where user_id =  ${userId} and leave_date >= date(adddate(NOW(), INTERVAL -30 day)) order by leave_date desc;`
        }
        else if(durationType == 'last3month'){
            sql = `select * from employee_leaves where user_id =  ${userId} and leave_date >= date(adddate(NOW(), INTERVAL -3 MONTH)) order by leave_date desc;`
        }
        else if(durationType == 'last6month'){
            sql = `select * from employee_leaves where user_id =  ${userId} and leave_date >= date(adddate(NOW(), INTERVAL -6 MONTH)) order by leave_date desc;`
        }
        else{
            sql = `select * from employee_leaves  where user_id =  ${userId} and leave_date <= date(adddate(NOW(), INTERVAL -1 year)) order by leave_date desc;`
        }

        console.log(sql);
        let [durationTypeResult] =  await conn.query(sql)
        if(durationTypeResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Duration Type filtered Scuccessfully",durationTypeResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}

exports.filterLeaveStatus = async(req,res)=>{
    // const {userId,leaveStatus} = req.body;
    // console.log(userId,leaveStatus);
    const userId = req.cookies.user_id;
    const {leaveStatus} = req.body;
    console.log(userId,leaveStatus);
    try {
        let sql;
        if(leaveStatus == "all"){
            sql = `select * from employee_leaves where user_id = ${userId} ;`
        }else{
            sql = `select * from employee_leaves where user_id = ${userId} and status = '${leaveStatus}';`
        }
        // console.log(sql);
        let [leaveStatusResult] = await conn.query(sql)
        if(leaveStatusResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Status filter successfully",leaveStatusResult)
    } catch (error) {
        return sendResponse(res,500, "Internal Server Error")    
    }
}

/*-----------------------------Sorting Section of Filter leaves----------------------------- */
exports.leaveTypeSorting = async(req,res)=>{
    const userId = req.cookies.user_id;
    const {inputFlag} = req.body;
    console.log(userId,inputFlag);
    try {
        let sql;
        //input flag will come from button id.
        if(inputFlag == 'leave_type_sorting'){
            sql = `select * from employee_leaves where user_id = ${userId} order by leave_type;`
        }
        else{
            sql = `select * from employee_leaves where user_id = ${userId} order by leave_type desc;`
        }
        console.log(sql);
        let [leaveTypeSortingResult] = await conn.query(sql)
        if(leaveTypeSortingResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Leave Type Sorting Successfully",leaveTypeSortingResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}

exports.byDateSorting = async(req,res)=>{
    const userId = req.cookies.user_id;
    const {inputFlag} = req.body;
    console.log(userId,inputFlag);
    try {
        let sql;
        if(inputFlag == 'date_sorting'){
            sql = `select * from employee_leaves where user_id = ${userId} order by leave_date;`
        }
        else{
            sql = `select * from employee_leaves where user_id = ${userId} order by leave_date desc;`
        }
        console.log(sql);
        let [dateSortingResult] = await conn.query(sql)
        if(dateSortingResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Sorting by date Successfully",dateSortingResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}