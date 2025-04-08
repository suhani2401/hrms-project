const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'esparkbiz10@gmail.com',
        pass: 'yrizboeojjotepnm'
    }
});

const sendMail = (to, subject, html) => {
    const mailOptions = {
        from: 'esparkbiz10@gmail.com',
        to: to,
        subject: subject,
        html: html
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log('Error sending email', error);
        } else {
            console.log('Email sent: ' + info.response);
        }
    });
};

module.exports = { sendMail };