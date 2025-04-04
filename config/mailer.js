const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'anjaliajayrai1001@gmail.com',
        pass: 'qrctbsdozqmxueku'
    }
});

const sendMail = (to, subject, text, html) => {
    const mailOptions = {
        from: 'anjaliajayrai1001@gmail.com',
        to: to,
        subject: subject,
        text: text,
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