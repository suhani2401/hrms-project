const con = require("../../config/db");
const sendMail = require("../nodemailer");
const {sendResponse} = require("../../helper/generalResponse");


exports.forget_password = async(req,res) => {
    try{
    const email = req.body.email

    const query1 = `select password from employee_bd where email = '${email}'`
    const [result] = await con.query(query1)
 
    if(result.length != 0){
        const subject = "reset password"
        const text = ""
        const html = `<h2>below given is the link to reset your password</h2><h4><a href="#?email = ${email}">reset password</a></h4>`


        sendMail(email, subject, text, html)
    }

    else{
        const subject = "wrong email"
        const text = ""
        const html = `<h2>provided email is wrong, please check it once</h2>`

        sendMail(email, subject, text, html)

    }

    sendResponse(res,200,"email seent successfully")
}
    // res.send("hello....")
    catch(error){
        sendResponse(res,500,"error in sending mail for forget password", error)
    }
}

exports.forget_reset_password = async(req,res) => {
    try{
        const email = req.query.email
        const password = req.body.password   
        const query1 = `update employee_bd set password = '${password}' where email = '${email}'`
        await con.query(query1)
    
    sendResponse(res,200,"password set successfully")
}
    catch(error){
        sendResponse(res,500,"error in setting password",error);                                             
    }
}