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

exports.manager = (req,res)=>{
    res.render("./managerPages/manager");
}


exports.hrdashboard = (req,res)=>{
    res.render("./managerPages/dashboard");
}