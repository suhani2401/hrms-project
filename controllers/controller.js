exports.homePage = (req, res) => {
    res.render("Candidate_form");
}

exports.loginPage = (req, res) => {
    console.log(req.body);
    res.render("LoginPage")
}

exports.setPassword = (req, res) => {
    res.render("SetPassword")
}

exports.submitdata = (req, res) => {
    console.log(req.body,req.file);
    res.json("hello")
}

exports.loginuser = (req, res) => {
    console.log(req.body);
     res.json("halooooooo");
}


exports.setPASS = (req, res) => {
    console.log(req.body);
    res.json("helllloooo");
}
