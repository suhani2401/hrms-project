const con = require("../config/db");

const { sendResponse } = require("../helper/sendResponse");

exports.dashboard = (req,res)=>{
    res.setHeader('Cache-Control', 'no-store')

        const user = req.cookies.token
        // console.log(".....................................", user);
        if(!user){
            res.redirect('../login')
        }
    res.render("./selfPages/dashboard");
}

exports.hotline = (req,res)=>{
    res.setHeader('Cache-Control', 'no-store')

        const user = req.cookies.token
        // console.log(".....................................", user);
        if(!user){
            res.redirect('../login')
        }
    res.render("./selfPages/hotline");
}

exports.attendance = (req,res)=>{
    res.render("./selfPages/attendance");
}

exports.leaves = (req,res)=>{
    // console.log("inside the leaves routes");
    // console.log("---------------------------:  ",req.user_id);
    res.render("./selfPages/leaves");
}

exports.expense_claims = (req,res)=>{
    res.render("./selfPages/expense-claims");
}

exports.self_profile = (req,res)=>{
    res.render("./selfPages/self-profile/self-profile");
}

exports.edit_profile = (req,res)=>{
    res.render("./selfPages/edit-profile/edit-profile");
}

exports.change_password = (req,res)=>{
    res.render("./ChangePassword");
}

exports.emp_profile = async(req,res)=>{
    try{

        // console.log("user id in request: ",req.user_id);
        // console.log(req.params);
        var user_id = req.query.user_id
        // var final_user_id = user_id[0]
        // console.log('meri user-id hai ye...',user_id);
    
        const query1 = `select eb.user_id, eb.emp_id, eb.fname, eb.lname, eb.is_employee, eb.allowed_wfh, eb.emergency_phone, eb.phone, eb.email, esn.linkedin_username, esn.twitter_username, esn.facebook_username, ed.profile_pic, eb.bio, DATE_FORMAT(dob, '%d/%m/%Y') AS FormattedDOB, eb.designation from employee_bd eb left join employee_documents ed on eb.user_id = ed.user_id left join employee_social_network esn on eb.user_id = esn.user_id where eb.user_id = ${user_id}`;
        const [profile_data] = await con.query(query1); 
    
        const duration = `SELECT TIMESTAMPDIFF(YEAR, joining_date  , CURDATE()) AS Years,TIMESTAMPDIFF(MONTH, joining_date , CURDATE()) %12  AS Months,DATEDIFF(CURDATE(), DATE_ADD(joining_date  , INTERVAL TIMESTAMPDIFF(YEAR, joining_date , CURDATE()) YEAR)) AS Days FROM employee_bd WHERE user_id=${user_id}`;
    
    
        const [duration_data] = await con.query(duration);
    
        // console.log('profile_data', profile_data);
        // console.log('duration_data', duration_data);
        res.render("./emp-profile", {profile_data,duration_data});
    
        // sendResponse(res, 200, "Profile Data Found", {profile_data,duration_data});

    }
    catch(e){
        res.render("./emp-profile");
    }
}

exports.manager = (req,res)=>{
    res.render("./managerPages/manager");
}


exports.hr_dashboard = (req,res)=>{
    res.render("./managerPages/dashboard");
}
exports.hr_attendance = (req,res)=>{
    res.render("./managerPages/attendance");
}
exports.hr_leaves = (req,res)=>{
    res.render("./managerPages/leaves");
}
exports.hr_expense_claims = (req,res)=>{
    res.render("./managerPages/expense_claims");
}
exports.hr_teams = (req,res)=>{
    res.render("./managerPages/teams");
}
exports.hr_resignation = (req,res)=>{
    res.render("./managerPages/resignation");
}
