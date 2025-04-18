const conn = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");

/*----------------------------Search Section of Filter Leaves-------------------------------- */
exports.filterLeavesType = async(req,res)=>{
    const userId = req.userId;
    const {leave_type} = req.body;
    console.log(userId,leave_type);
    try {
        let sql = `select *, DATE_FORMAT(leave_date, '%Y-%m-%d') AS newLeave_date from employee_leaves where user_id = ${userId} and leave_type like '%${leave_type}%' order by leave_date desc;`
        // console.log(sql);
        let [leaveTypeResult] = await conn.query(sql);

        if(leaveTypeResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Leave Type filtered Scuccessfully",leaveTypeResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error",error)
    }
}

exports.filterLeavesDuration = async(req,res)=>{
    const userId = req.userId;
    const {durationType} = req.body;
    console.log(userId,durationType);
    try {
        let sql ;
        if(durationType == 'duration'){
            sql = `select *,DATE_FORMAT(leave_date, '%Y-%m-%d') AS newLeave_date from employee_leaves where user_id = ${userId} order by leave_date desc ;`
        }
        else if(durationType == 'thismonth'){
            sql = `select *,DATE_FORMAT(leave_date, '%Y-%m-%d') AS newLeave_date from employee_leaves where user_id = ${userId} and month(leave_date) = month(curdate()) order by leave_date desc;`
        }
        else if(durationType == 'last30days'){
            sql = `select *,DATE_FORMAT(leave_date, '%Y-%m-%d') AS newLeave_date from employee_leaves where user_id =  ${userId} and leave_date >= date(adddate(NOW(), INTERVAL -30 day)) order by leave_date desc;`
        }
        else if(durationType == 'last3month'){
            sql = `select *,DATE_FORMAT(leave_date, '%Y-%m-%d') AS newLeave_date from employee_leaves where user_id =  ${userId} and leave_date >= date(adddate(NOW(), INTERVAL -3 MONTH)) order by leave_date desc;`
        }
        else if(durationType == 'last6month'){
            sql = `select *,DATE_FORMAT(leave_date, '%Y-%m-%d') AS newLeave_date from employee_leaves where user_id =  ${userId} and leave_date >= date(adddate(NOW(), INTERVAL -6 MONTH)) order by leave_date desc;`
        }
        else{
            sql = `select *,DATE_FORMAT(leave_date, '%Y-%m-%d') AS newLeave_date from employee_leaves  where user_id =  ${userId} and leave_date <= date(adddate(NOW(), INTERVAL -1 year)) order by leave_date desc;`
        }

        // console.log(sql);
        let [durationTypeResult] =  await conn.query(sql)
        if(durationTypeResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Duration Type filtered Scuccessfully",durationTypeResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error",error)
    }
}

exports.filterLeaveStatus = async(req,res)=>{
    const userId = req.userId;
    const {leaveStatus} = req.body;
    console.log(userId,leaveStatus);
    try {
        let sql;
        if(leaveStatus == "all"){
            sql = `select *,DATE_FORMAT(leave_date, '%Y-%m-%d') AS newLeave_date from employee_leaves where user_id = ${userId} order by leave_date desc ;`
        }else{
            sql = `select *,DATE_FORMAT(leave_date, '%Y-%m-%d') AS newLeave_date from employee_leaves where user_id = ${userId} and status = '${leaveStatus}' order by leave_date desc;`
        }
        // console.log(sql);
        let [leaveStatusResult] = await conn.query(sql)
        if(leaveStatusResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Status filter successfully",leaveStatusResult)
    } catch (error) {
        return sendResponse(res,500, "Internal Server Error",error)    
    }
}

/*-----------------------------Sorting Section of Filter leaves----------------------------- */
exports.leaveTypeSorting = async(req,res)=>{
    const userId = req.userId;
    const {inputFlag} = req.body;
    console.log(userId,inputFlag);
    try {
        let sql;
        //input flag will come from button id.
        if(inputFlag == 'leave_type_sorting'){
            sql = `select *,DATE_FORMAT(leave_date, '%Y-%m-%d') AS newLeave_date from employee_leaves where user_id = ${userId} order by leave_type,leave_date ;`
        }
        else{
            sql = `select *,DATE_FORMAT(leave_date, '%Y-%m-%d') AS newLeave_date from employee_leaves where user_id = ${userId} order by leave_type desc,leave_date desc;`
        }
        // console.log(sql);
        let [leaveTypeSortingResult] = await conn.query(sql)
        if(leaveTypeSortingResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Leave Type Sorting Successfully",leaveTypeSortingResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error",error)
    }
}

exports.byDateSorting = async(req,res)=>{
    const userId = req.userId;
    const {inputFlag} = req.body;
    console.log(userId,inputFlag);
    try {
        let sql;
        if(inputFlag == 'date_sorting'){
            sql = `select *,DATE_FORMAT(leave_date, '%Y-%m-%d') AS newLeave_date from employee_leaves where user_id = ${userId} order by leave_date;`
        }
        else{
            sql = `select *,DATE_FORMAT(leave_date, '%Y-%m-%d') AS newLeave_date from employee_leaves where user_id = ${userId} order by leave_date desc;`
        }
        // console.log(sql);
        let [dateSortingResult] = await conn.query(sql)
        if(dateSortingResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Sorting by date Successfully",dateSortingResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error",error)
    }
}