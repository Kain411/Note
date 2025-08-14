const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
const crypto = require('crypto');
dotenv.config();

class EmailService {
    constructor() {}

    async sendEmail(data) {
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USERNAME,
                pass: process.env.EMAIL_PASSWORD,
            },
        });
    
        const info = await transporter.sendMail({
            from: `"${data.username}" <${data.from}>`,
            to: data.to,
            subject: data.title,
            text: data.content,
            html: data.htmlContent,
        });
    
        return info;
    }

    async getCode(email) {

        const code = crypto.randomInt(100000, 1000000);

        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USERNAME,
                pass: process.env.EMAIL_PASSWORD,
            },
        });
    
        const info = await transporter.sendMail({
            from: `"ADMIN" <${process.env.EMAIL_USERNAME}>`,
            to: email,
            subject: "Mã xác thực",
            text: "Mã xác thực",
            html: `Mã xác thực mật khẩu của bạn là: <b style="">${code}</b>&nbsp;.&nbsp;<div>Vui lòng <i><b>không</b></i><b><i> chia sẻ</i></b> mã xác thực này!!!</div>`,
        });
    
        return code.toString();
    }
}

module.exports = new EmailService();