const conn = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");

/*----------------------------Search Section of Filter Expenses-------------------------------- */
exports.filterExpensesByType = async(req,res)=>{
    // const {userId , expenseType} = req.body;
    const userId = req.cookies.user_id;
    const {expense} = req.body;
    // console.log(userId,expense);
    try {
        let sql = `select * from employee_expenses where user_id = ${userId} and title like '%${expense}%' order by bill_date desc;`
        // console.log(sql);
        let [expenseTypeResult] = await conn.query(sql)

        if(expenseTypeResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Expense Type filtered Scuccessfully",expenseTypeResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}

exports.filterExpenseByStatus = async(req,res)=>{
    // const {userId , expenseStatus} = req.body;
    const userId = req.cookies.user_id;
    const {expenseStatus} = req.body;
    // console.log(userId,expenseStatus);
    try {
        let sql;
        if(expenseStatus == 'all'){
            sql = `select * from employee_expenses where user_id = ${userId} order by bill_date desc;`
        }
        else{
            sql = `select * from employee_expenses where user_id = ${userId} and approve_status = '${expenseStatus}' order by bill_date desc;`
        }
        // console.log(sql);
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
    const userId = req.cookies.user_id;
    const {expenseDuration,from_date, to_date} = req.body;
    console.log(userId,expenseDuration,from_date,to_date);
    try {
        let sql ;
        if(expenseDuration == 'all'){
            sql = `select * from employee_expenses where user_id = ${userId}`
        }
        else if(expenseDuration == 'today'){
            sql = `select * from employee_expenses where user_id = ${userId} and date(bill_date) = curdate();`
        }
        else if(expenseDuration == 'yesterday'){
            sql = `select * from employee_expenses where user_id = ${userId} and date(bill_date) = date(adddate(now(),interval -1 day)) order by bill_date desc;`
        }
        else if(expenseDuration == 'last7days')[
            sql = `select * from employee_expenses where user_id = ${userId} and date(bill_date) >= date(adddate(now(),interval -7 day)) order by bill_date desc;`
        ]
        else if(expenseDuration == 'last30days'){
            sql = `select * from employee_expenses where user_id = ${userId} and date(bill_date) >= date(adddate(now(),interval -30 day)) order by bill_date desc;`
        }
        else if(expenseDuration == 'thismonth'){
            sql = `select * from employee_expenses where user_id = ${userId} and month(bill_date) = month(now());`
        }
        else if(expenseDuration == 'lastmonth'){
            sql = `select * from employee_expenses where user_id = ${userId} and month(bill_date) = month(adddate(now(), interval -1 month)) order by bill_date desc;`
        }
        else {
            console.log('hi');
            sql = `select * from employee_expenses where user_id = ${userId} and date(bill_date) between '${from_date}' and '${to_date}' order by bill_date desc;`
        }
        console.log(sql);
        let[expenseBillResult] = await conn.query(sql)

        if(expenseBillResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Expense By Bill Date filtered Scuccessfully",expenseBillResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}

/*-----------------------------Sorting Section of Filter Expense----------------------------- */
exports.expenseTypeSorting = async(req,res)=>{
    const userId = req.cookies.user_id;
    const {inputFlag} = req.body;
    console.log(userId,inputFlag);
    try {
        let sql;
        //input flag will come from button id.
        if(inputFlag == "expense_type_sorting"){
            sql = `select * from employee_expenses where user_id = ${userId} order by title;`
        }
        else{
            sql = `select * from employee_expenses where user_id = ${userId} order by title desc;`
        }
        // console.log(sql);
        let [expenseTypeSortingResult] = await conn.query(sql)

        if(expenseTypeSortingResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Expense Sorting By Type Successfully",expenseTypeSortingResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}

exports.expenseCategorySorting = async(req,res)=>{
    const userId = req.cookies.user_id;
    const {inputFlag} = req.body;
    console.log(userId,inputFlag);
    try {
        let sql;
        //input flag will come from button id.
        if(inputFlag == "category_sorting"){
            sql = `select * from employee_expenses where user_id = ${userId} order by category;`
        }
        else{
            sql = `select * from employee_expenses where user_id = ${userId} order by category desc;`
        }
        console.log(sql);
        let [expenseCatSortingResult] = await conn.query(sql)
        
        if(expenseCatSortingResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Expense Sorting By Category Successfully",expenseCatSortingResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}

exports.expenseAmountSorting = async(req,res)=>{
    const userId = req.cookies.user_id;
    const {inputFlag} = req.body;
    console.log(userId,inputFlag);
    try {
        let sql;
        //input flag will come from button id.
        if(inputFlag == "amount_sorting"){
            sql = `select * from employee_expenses where user_id = ${userId} order by amount + 0 ;`
        }
        else{
            sql = `select * from employee_expenses where user_id = ${userId} order by amount + 0 desc;`
        }
        // console.log(sql);
        let [expenseAmountSortingResult] = await conn.query(sql)
        
        if(expenseAmountSortingResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Expense Sorting By Amount Successfully",expenseAmountSortingResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}

exports.expenseBillSorting = async(req,res)=>{
    const userId = req.cookies.user_id;
    const {inputFlag} = req.body;
    console.log(userId,inputFlag);
    try {
        let sql;
        //input flag will come from button id.
        if(inputFlag == "bill_sorting"){
            sql = `select * from employee_expenses where user_id = ${userId} order by bill_date;`
        }
        else{
            sql = `select * from employee_expenses where user_id = ${userId} order by bill_date desc;`
        }
        // console.log(sql);
        let [expenseBillSortingResult] = await conn.query(sql)
        
        if(expenseBillSortingResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Expense Sorting By Bill Date Successfully",expenseBillSortingResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}
