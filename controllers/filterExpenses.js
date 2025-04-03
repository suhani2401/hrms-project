const conn = require("../config/db");
const { sendResponse } = require("../helper/generalResponse");

/*----------------------------Search Section of Filter Expenses-------------------------------- */
exports.filterExpensesByType = async(req,res)=>{
    const {userId , expenseType} = req.body;
    console.log(userId,expenseType);
    try {
        let sql = `select * from employee_expenses where user_id = ${userId} and title like '%${expenseType}%' order by bill_date desc;`
        // console.log(sql);
        let [expenseTypeResult] = await conn.query(sql)
        return sendResponse(res,200,"Expense Type filtered Scuccessfully",expenseTypeResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}

exports.filterExpenseByStatus = async(req,res)=>{
    const {userId , expenseStatus} = req.body;
    console.log(userId,expenseStatus);
    try {
        let sql;
        if(expenseStatus == 'all'){
            sql = `select * from employee_expenses order by bill_date desc;`
        }
        else{
            sql = `select * from employee_expenses where user_id = 35 and approve_status = '${expenseStatus}' order by bill_date desc;`
        }
        console.log(sql);
        let [expenseStatusResult] = await conn.query(sql)
        if(expenseStatusResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Expense By Status filtered Scuccessfully",expenseStatusResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}

exports.filterExpenseByBillDate = async(req,res)=>{
    try {
        return sendResponse(res,200,"Expense By Bill Date filtered Scuccessfully")
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}