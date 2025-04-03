const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth:{
        user: 'parmitaupadhyay17@gmail.com',
        pass: 'qioummnwprremkqe'
    }
});

const sendMail = (to, subject, text, html) => {
    const mailOptions = {
        from: 'parmitaupadhyay17@gmail.com',
        to: to,
        subject: subject,
        text: text,
        html : html
    };

    transporter.sendMail(mailOptions,(error, info) => {
        if(error){
            console.log('Error sending email', error);
        } else{
            console.log('Email sent: ' + info.response);
        }
    });
};

module.exports = { sendMail };