exports.dashboard = (req,res)=>{
    res.render("./selfPages/dashboard");
}

exports.hotline = (req,res)=>{
    res.render("./selfPages/hotline");
}

exports.attendance = (req,res)=>{
    res.render("./selfPages/attendance");
}

exports.leaves = (req,res)=>{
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

exports.emp_profile = (req,res)=>{
    console.log(req.params);
    res.render("./emp-profile");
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
