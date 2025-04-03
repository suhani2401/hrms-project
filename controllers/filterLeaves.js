const conn = require("../config/db");
const { sendResponse } = require("../helper/generalResponse");

/*----------------------------Search Section of Filter Leaves-------------------------------- */
exports.filterLeavesType = async(req,res)=>{
    const {userId,leaveType} = req.body;
    console.log(userId,leaveType);
    try {
        let sql = `select * from employee_leaves where user_id = ${userId} and leave_type = '${leaveType}'`
        // console.log(sql);
        let [leaveTypeResult] = await conn.query(sql);

        if(leaveTypeResult.length == 0){
            return sendResponse(res,200,"No Leaves Found")
        }
        return sendResponse(res,200,"Leave Type filtered Scuccessfully",leaveTypeResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}

exports.filterLeavesDuration = async(req,res)=>{
    const {userId, durationType} = req.body;
    // console.log(userId,durationType);
    try {
        let sql ;
        if(durationType == 'all'){
            sql = `select * from employee_leaves;`
        }
        else if(durationType == 'this month'){
            sql = `select * from employee_leaves where month(date) = month(curdate());`
        }
        else if(durationType == 'last 30 days'){
            sql = `select * from employee_leaves where date >= adddate(NOW(), INTERVAL -30 day);`
        }
        else if(durationType == 'last 3 months'){
            sql = `select * from employee_leaves where date >= adddate(NOW(), INTERVAL -3 month);`
        }
        else if(durationType == 'last 6 months'){
            sql = `select * from employee_leaves where date >= adddate(NOW(), INTERVAL -6 month);`
        }
        else{
            sql = `select * from employee_leaves where date >= adddate(NOW(), INTERVAL -1 year);`
        }

        console.log(sql);
        let [durationTypeResult] =  await conn.query(sql)
        if(durationTypeResult.length == 0){
            return sendResponse(res,200,"No Records Found.")
        }
        return sendResponse(res,200,"Duration Type filtered Scuccessfully",durationTypeResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}

exports.filterLeaveStatus = async(req,res)=>{
    const {userId,leaveStatus} = req.body;
    // console.log(userId,leaveStatus);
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
            return sendResponse(res,200,"Record Not Found")
        }
        return sendResponse(res,200,"Status filter successfully",leaveStatusResult)
    } catch (error) {
        return sendResponse(res,500, "Internal Server Error")    
    }
}

/*-----------------------------Sorting Section of Filter leaves----------------------------- */
exports.leaveTypeSorting = async(req,res)=>{
    const {userId,inputFlag} = req.body;
    console.log(userId,inputFlag);
    try {
        let sql;
        //input flag will come from button id.
        if(inputFlag == 0){
            sql = `select * from employee_leaves where user_id = ${userId} order by leave_type;`
        }
        else{
            sql = `select * from employee_leaves where user_id = 16 order by leave_type desc;`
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
    const {userId,inputFlag} = req.body;
    console.log(userId,inputFlag);
    try {
        let sql;
        if(inputFlag == 0){
            sql = `select * from employee_leaves where user_id = ${userId} order by date;`
        }
        else{
            sql = `select * from employee_leaves where user_id = ${userId} order by date desc;`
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