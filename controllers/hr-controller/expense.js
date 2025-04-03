const con = require("../../config/db");
// const sendMail = require("../controllers/nodemailer");
const {sendResponse} = require("../../helper/generalResponse");

// exports.expense_create = async(req,res) => {
//     try{
//     const email = req.cookies.email;
//     const data = req.body

//     const query1 = `select user_id from employee_bd where email = '${email}'`
//     const [result] = await con.query(query1)
//     const user_id = result[0].user_id;

//     const query2 = `insert into employee_expenses(user_id,title,category,description,amount,bill_date,payment_method)`
//     const values = [user_id,body.title,body.category,data.description,data.amount,data.bill_date,data.payment_method]

//     await con.query(query2,values)

//     sendResponse(res,200,"expense created successfully")
//     }
//     catch(error){
//         sendResponse(res,500,"error in creating expense",error)
//     }
// }

exports.show_expenses = async(req,res) => {
    try{
    const query1 = `select * from employee_expenses`
    const [result] = await con.query(query1)

    // res.json({result})

    sendResponse(res,200,"expense data fetched successfully",result)
    }
    catch(error){
        return sendResponse(res,500,"error in fetching expense data",error)
    }
}

exports.approve = async(req,res) => {
    try{
    const id = req.body.id
    const query1 =`update employee_expenses set approve_status = 1 where id = ${id}`
    await con.query(query1)

    sendResponse(res,200,"expense approved successfully")
    }
    catch(error){
        sendResponse(res,500,"error in approving expense",error)
    }
}

exports.reject = async(req,res) => {
    try{
    const id = req.body.id
    const query2 = `update employee_expenses set approve_status = 0 where id = ${id}`
    await con.query(query2)

    sendResponse(res,200,"expense rejected successfully")
    }
    catch(error){
        sendResponse(res,500,"error in rejecting expense",error)
    }
}

exports.search_by_category = async(req,res) => {
    try{
        const category = req.body.category
        const name = req.body.name

        // if(name = ""){
        //     const query1 = `select * from employee_expenses where category = '${category}'`
        //     const [result] = await con.query(query1)

        //     sendResponse(res,200,"search data fetched successfully",result)
        // }
        // else{
            const query1 = `select * from employee_expenses where (category = '${category}') and (fname like '%${name}%' or fname like '%${name}%')`
            const [result] = await con.query(query1)

            sendResponse(res,200,"search data fetched successfully",result)
        // }
    }
    catch(error){
        sendResponse(res,500,"error in search data",error)
    }
}

exports.search_by_expname = async(req,res) => {
    try{
        const category = req.body.category
        const name = req.body.name

        if(category = 'all'){
            const query1 = `select * from employee_expenses where name = '${name}'`
            const [result] = await con.query(query1)

            sendResponse(res,200,"search by name data fetched successfully",result)
        }
        else{
            const query1 = `select * from employee_expenses where name = '${name}' and category = '${category}'`
            const [result] = await con.query(query1)

            sendResponse(res,200,"search by name data fetched successfully",result)
        }
    }
    catch(error){
        sendResponse(res,500,"error in fetching search by name data",error)
    }
}