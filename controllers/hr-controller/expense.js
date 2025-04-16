const con = require("../../config/db");
// const sendMail = require("../controllers/nodemailer");
const {sendResponse} = require("../../helper/sendResponse");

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
    const query1 = `select employee_expenses.*,employee_bd.fname,employee_bd.lname from employee_expenses join employee_bd on employee_bd.user_id = employee_expenses.user_id where employee_expenses.approve_status = 'pending'`
    const [result] = await con.query(query1)
    // console.log(result);
    // console.log(result[0].bill_date);

    if(result.length == 0){
        return sendResponse(res, 200, "No Record Found");
    }
    // res.json({result})
    if(result.length == 0){
        return sendResponse(res,200,"No Record Found")
    }
    for(let i = 0; i<result.length;i++){
        result[i].bill_date = (result[i].bill_date) ? result[i].bill_date.toLocaleDateString() : null
    }
    // console.log(result.bill_date);


    return sendResponse(res,200,"expense data fetched successfully",result)
    }
    catch(error){
        return sendResponse(res,500,"error in fetching expense data",error)
    }
}

exports.approve = async(req,res) => {
    try{
        // console.log(req.body.data);
    const id = req.body.data.id;
    const user_id = req.body.data.user_id;
    
    const query1 =`update employee_expenses set approve_status = 'approved' where user_id = ${user_id} and id = ${id}`
    await con.query(query1)

    sendResponse(res,200,"expense approved successfully")
    }
    catch(error){
        console.log(error);
        
        sendResponse(res,500,"error in approving expense",error)
        
    }
}

exports.expenseReject = async(req,res) => {
    try{
    const id = req.body.data.id
    const user_id = req.body.data.user_id
    const query2 = `update employee_expenses set approve_status = 'rejected' where user_id = ${user_id} and id = ${id} `
    await con.query(query2)

    sendResponse(res,200,"expense rejected successfully")
    }
    catch(error){
        sendResponse(res,500,"error in rejecting expense",error)
    }
}

exports.search_by_category = async(req,res) => {
    console.log("hii");
    const {category} = req.body;
    try{
        let query1;
        if(category == 'all'){
            query1 = `select employee_expenses.*,employee_bd.fname,employee_bd.lname from employee_expenses join employee_bd on employee_bd.user_id = employee_expenses.user_id where employee_expenses.approve_status = 'pending';`
        }else{
            query1 = `select employee_expenses.*,employee_bd.fname,employee_bd.lname from employee_expenses join employee_bd on employee_bd.user_id = employee_expenses.user_id where employee_expenses.approve_status = 'pending' and employee_expenses.category = '${category}'`
        }
        // console.log(query1);
        const [result] = await con.query(query1)
        if(result.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        console.log(result);
        sendResponse(res,200,"search data fetched successfully",result)
    }
    catch(error){
        sendResponse(res,500,"error in search data",error)
    }
}

exports.search_by_expname = async(req,res) => {
    try{
        const {expenseTitle} = req.body
        // console.log(expenseTitle);
        let query1 = `select employee_expenses.*,employee_bd.fname,employee_bd.lname from employee_expenses join employee_bd on employee_bd.user_id = employee_expenses.user_id where employee_expenses.approve_status = 'pending' and employee_expenses.title like '%${expenseTitle}%'`
            // const query1 = `select * from employee_expenses where title like '%${expenseTitle}%';`
            const [result] = await con.query(query1)
            if(result.length == 0){
                return sendResponse(res,200,"No Record Found")
            }

            sendResponse(res,200,"search by name data fetched successfully",result)
    }
    catch(error){
        sendResponse(res,500,"error in fetching search by name data",error)
    }
}


/*---------------------------Expense Search By Status on HR Side----------------------------------- */
exports.expenseHistory = async(req,res)=>{
    try
    {
        let sql = `select employee_expenses.*,employee_bd.fname,employee_bd.lname from employee_expenses join employee_bd on employee_bd.user_id = employee_expenses.user_id order by employee_expenses.approve_status = 'pending' desc`;
        // console.log(sql);
        let [expenseStatusResult] = await con.query(sql)

        if(expenseStatusResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Expense By Status filtered Scuccessfully",expenseStatusResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}

exports.history_search_by_category = async (req, res) =>
{
    console.log("hii");
    const { category } = req.body;
    try
    {
        let query1;
        if (category == 'all')
        {
            query1 = `select employee_expenses.*,employee_bd.fname,employee_bd.lname from employee_expenses join employee_bd on employee_bd.user_id = employee_expenses.user_id order by employee_expenses.approve_status = 'pending' desc;`
        } else
        {
            query1 = `select employee_expenses.*,employee_bd.fname,employee_bd.lname from employee_expenses join employee_bd on employee_bd.user_id = employee_expenses.user_id where employee_expenses.category = '${category}' order by employee_expenses.approve_status = 'pending' desc;`
        }
        // console.log(query1);
        const [result] = await con.query(query1)
        if (result.length == 0)
        {
            return sendResponse(res, 200, "No Record Found")
        }
        console.log(result);
        sendResponse(res, 200, "search data fetched successfully", result)
    }
    catch (error)
    {
        sendResponse(res, 500, "error in search data", error)
    }
}

exports.history_search_by_expname = async (req, res) =>
{
    try
    {
        const { expenseTitle } = req.body
        // console.log(expenseTitle);
        let query1 = `select employee_expenses.*,employee_bd.fname,employee_bd.lname from employee_expenses join employee_bd on employee_bd.user_id = employee_expenses.user_id where employee_expenses.title like '%${expenseTitle}%' order by employee_expenses.approve_status = 'pending' desc;`
        // const query1 = `select * from employee_expenses where title like '%${expenseTitle}%';`
        const [result] = await con.query(query1)
        if (result.length == 0)
        {
            return sendResponse(res, 200, "No Record Found")
        }

        sendResponse(res, 200, "search by name data fetched successfully", result)
    }
    catch (error)
    {
        sendResponse(res, 500, "error in fetching search by name data", error)
    }
}