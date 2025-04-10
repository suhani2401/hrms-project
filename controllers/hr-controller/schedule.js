const con = require("../../config/db");
const sendMail = require("../nodemailer");
const { sendResponse } = require("../../helper/sendResponse");


exports.schedule_mail = async (req, res) => {

    try {
        // console.log("hiiiiiiii............");
        const body = req.body;
        // console.log(body);

        const query1 = `select user_id from employee_bd where email = '${body.email}'`
        // console.log(query1);
        const [result] = await con.query(query1)
        const user_id = result[0].user_id;
        // console.log(user_id);

        const query2 = `insert into employee_interview(user_id, interview_date, interview_venue, interview_time, interviewer) values(?,?,?,?,?)`
        const values = [user_id, body.interview_date, body.interview_venue, body.interview_time, body.interviewer]
        await con.query(query2, values)
        console.log(query2);
        const subject = "interview schedule"
        const html = `<h2>below given is your interview schedule please be prepared</h2><h4>Interview date: ${body.interview_date}</h4><h4>Interview time: ${body.interview_time}</h4><h4>Interview venue: ${body.interview_venue}</h4><h4>Interviewer: ${body.interviewer}</h4>`
        // console.log(text);

        sendMail(body.email, subject, html)
        console.log(subject);


        // console.log(result)

        sendResponse(res, 200, "interview scheduled successfully")
    }
    catch (error) {
        console.log(error);
        sendResponse(res, 500, "error in interview scheduling", error)
    }
}