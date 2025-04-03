const con = require("../../config/db");
const sendMail = require("../../controllers/nodemailer");
const {sendResponse} = require("../../helper/generalResponse");


exports.forget_password = async(req,res) => {
    const email = req.body.email

    const query1 = `select password from employee_bd where email = '${email}'`
    const [result] = await con.query(query1)
 
    if(result.length != 0){
        const subject = "reset password"
        const text = ""
        const html = `<h2>below given is the link to reset your password</h2><h4><a href="#">reset password</a></h4>`


        sendMail(email, subject, text, html)
    }

    else{
        const subject = "wrong email"
        const text = ""
        const html = `<h2>provided email is wrong, please check it once</h2>`

        sendMail(email, subject, text, html)

    }
    res.send("hello....")
}