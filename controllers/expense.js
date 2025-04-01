const con = require("../config/db");
const sendResponse = require("../helper/generalResponse");

exports.expense_create = async(req,res) => {
    try{
    const email = req.cookies.email;
    const data = req.body

    const query1 = `select user_id from employee_bd where email = '${email}'`
    const [result] = await con.query(query1)
    const user_id = result[0].user_id;

    const query2 = `insert into employee_expenses(user_id,title,category,description,amount,bill_date,payment_method)`
    const values = [user_id,body.title,body.category,data.description,data.amount,data.bill_date,data.payment_method]

    await con.query(query2,values)

    sendResponse(res,200,"expense created successfully")
    }
    catch{
        sendResponse(res,500,"error in creating expense")
    }
}

exports.show_expenses = async(req,res) => {
    try{
    const query1 = `select * from employee_expenses`
    const [result] = await con.query(query1)

    sendResponse(res,200,"expense data fetched successfully")
    }
    catch{
        sendResponse(res,500,"error in fetching expense data")
    }
}

exports.approve = async(req,res) => {
    try{
    const id = req.body.id
    const query1 =`update employee_expenses set approve_status = 1 where id = ${id}`

    sendResponse(res,200,"expense approved successfully")
    }
    catch{
        sendResponse(res,500,"error in approving expense")
    }
}

exports.reject = async(req,res) => {
    try{
    const id = req.body.id
    const query2 = `update employee_expenses set approve_status = 0 where id = ${id}`

    sendResponse(res,200,"expense rejected successfully")
    }
    catch{
        sendResponse(res,500,"error in rejecting expense")
    }
}