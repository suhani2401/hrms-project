const con = require("../../config/db");
const sendMail = require("../nodemailer");
const { sendResponse } = require("../../helper/sendResponse");
const jwt = require("jsonwebtoken")


exports.forget_password = async (req, res) => {
    try {

        
        const email = req.body.data.mail;
        console.log(email);
            
       let token = jwt.sign({
           email: req.body.data.mail
         }, process.env.SECRET_KEY, { expiresIn: "1h" });
        console.log("Forgot password token ........................................................",token);
        
        const query1 = `select password from employee_bd where email = '${email}'`
        const [result] = await con.query(query1);
        console.log(result);

        // if (result.length == 0) {
        //     sendResponse(res, 404, "Your Email id is wrong...")
        // }
        if (result.length != 0) {
            let link = "192.168.22.138:3000/set-password";
            const subject = "reset password"
            const html = `<h2>below given is the link to reset your password</h2><h4><a href='http://${link}/?email=${email}/?token=${token}'>Reset Your Password</a></h4>`


            sendMail(email, subject, html)
            sendResponse(res, 200, "email sent successfully")
        }

        else {
            // const subject = "wrong email"
            // const html = `<h2>provided email is wrong, please check it once</h2>`

            // sendMail(email, subject, html)
            sendResponse(res, 400, "Your Email id is wrong...")


        }

    }
    // res.send("hello....")
    catch (error) {
        sendResponse(res, 500, "error in sending mail for forget password", error)
    }
}

exports.forget_reset_password = async (req, res) => {
    try {
        const email = req.query.email
        const password = req.body.password
        const query1 = `update employee_bd set password = '${password}' where email = '${email}'`
        await con.query(query1)

        sendResponse(res, 200, "password set successfully")
    }
    catch (error) {
        sendResponse(res, 500, "error in setting password", error);
    }
}