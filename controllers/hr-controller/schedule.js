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
        // console.log(query2);

        let name = req.body.name;
        const subject = "Interview Scheduled";
        
        let html = `
        <p style="font-weight: 600; text-transform: capitalize; font-size: 1.3em;">Dear ${name},</p>
        <p>Your interview has been scheduled for ${body.interview_date} at ${body.interview_time}.</p>
        <p>Please be prepared for the interview and be available accordingly. All the Best!</p>
        <p>Interview venue: ${body.interview_venue}</p>`;
        // console.log(text);

        sendMail(body.email, subject, html);
        console.log(subject);


        // console.log(result)

        sendResponse(res, 200, "interview scheduled successfully")
    }
    catch (error) {
        console.log(error);
        sendResponse(res, 500, "error in interview scheduling", error)
    }
}