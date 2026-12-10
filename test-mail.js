require("dotenv").config();
const nodemailer = require("nodemailer");

// Cấu hình SMTP Gmail
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Kiểm tra và gửi email thử nghiệm
async function testMail() {
    try {
        console.log("Đang kiểm tra SMTP...");

        await transporter.verify();

        console.log("Kết nối SMTP thành công!");
        console.log("Đang gửi email thử nghiệm...");

        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            subject: "Bancollect - SMTP Test",
            text: "Kết nối Gmail thành công. Đây là email kiểm thử hệ thống."
        });

        console.log("Gửi email thành công!");
        console.log("Message ID:", info.messageId);

    } catch (error) {
        console.error("Lỗi:", error.message);
    }
}

testMail();