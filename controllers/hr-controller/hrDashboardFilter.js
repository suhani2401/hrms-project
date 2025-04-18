const db = require("../../config/db");
const { sendResponse } = require("../../helper/sendResponse");

/*---------------------------------Search By Employee Name------------------------------------- */
exports.hrDashboardFilterEmployee =async(req,res)=>{
    const name = req.body.name.trim();
    console.log(name);
    try {
        let sql = `select user_id,emp_id,fname,lname,phone,email,cvFile from employee_bd where is_employee = 1 and ((fname like '%${name}%' or lname like '%${name}%') or (CONCAT(fname, ' ', lname) LIKE '%${name}%') OR (CONCAT(lname, ' ', fname) LIKE '%${name}%'));`

        // console.log(sql);
        let[dashboardFilterResult] = await db.query(sql)
        // console.log(dashboardFilterResult);
        if(dashboardFilterResult.length == 0){
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Dashboard Search By Employee Name filtered Scuccessfully",dashboardFilterResult)
    } catch (error) {
        return sendResponse(res,500,"Failed to load data",error)

    }
}

/*---------------------------------Search By Candidate Name------------------------------------ */
exports.hrDashboardFilterCandidate =async(req,res)=>{
    const {name} = req.body;
    console.log(name);
    try {
        let sql = `select user_id,fname,lname,phone,email,cvFile from employee_bd where is_employee is null and ((fname like '%${name}%' or lname like '%${name}%') OR (CONCAT(fname, ' ', lname) LIKE '%${name}%') OR (CONCAT(lname, ' ', fname) LIKE '%${name}%')) ;`

        // console.log(sql);
        let[dashboardFilterResult] = await db.query(sql)
        // console.log(dashboardFilterResult);
        if(dashboardFilterResult.length == 0){
            console.log('hi');
            return sendResponse(res,200,"No Record Found")
        }
        return sendResponse(res,200,"Dashboard Search By Candidate Name filtered Scuccessfully",dashboardFilterResult)
    } catch (error) {
        return sendResponse(res,500,"Failed to load data",error)

    }
}