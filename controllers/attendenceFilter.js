const con = require("../config/db");
const { sendResponse } = require("../helper/sendResponse");

exports.filterAttendenceByDate = async(req,res)=>{
    const userId = req.cookies.user_id;
    const {Duration} = req.body;
    console.log(userId,Duration);
    try { 
        let sql ;
        if(Duration == 'all'){
            sql = `select * from employee_expenses where user_id = ${userId}`
        }
        else if(Duration == 'today'){
            sql = `select * from employee_expenses where user_id = ${userId} and date(bill_date) = curdate();`
        }
        else if(Duration == 'yesterday'){
            sql = `select * from employee_expenses where user_id = ${userId} and date(bill_date) = date(adddate(now(),interval -1 day)) order by bill_date desc;`
        }
        else if(Duration == 'last7days')[
            sql = `select * from employee_expenses where user_id = ${userId} and date(bill_date) >= date(adddate(now(),interval -7 day)) order by bill_date desc;`
        ]
        else if(Duration == 'last30days'){
            sql = `select * from employee_expenses where user_id = ${userId} and date(bill_date) >= date(adddate(now(),interval -30 day)) order by bill_date desc;`
        }
        else if(Duration == 'thismonth'){
            sql = `select * from employee_expenses where user_id = ${userId} and month(bill_date) = month(now());`
        }
        else if(Duration == 'lastmonth'){
            sql = `select * from employee_expenses where user_id = ${userId} and month(bill_date) = month(adddate(now(), interval -1 month)) order by bill_date desc;`
        }
        else {
            console.log('hi');
            sql = `select * from employee_expenses where user_id = ${userId} and date(bill_date) between '${from_date}' and '${to_date}' order by bill_date desc;`
        }
        console.log(sql);
        let[expenseBillResult] = await con.query(sql)

        if(expenseBillResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Expense By Bill Date filtered Scuccessfully",expenseBillResult)
    } catch (error) {
        return sendResponse(res,500,"Internal Server Error")
    }
}
