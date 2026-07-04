import nodemailer from "nodemailer";

import dotenv from "dotenv";

dotenv.config();


const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASS,
    },
    tls: {
        rejectUnauthorized: false,
    },

});

transporter.verify((error, success)=>{
    if (error){
        console.log("Mailer Error:", error);
    }else{
        console.log("mail server is ready to end emails");
    }
});

export const sendMail= async(to, subject, html)=>{
    try {
        const info= await transporter.sendMail({
            from: `"MYNTRA"<${process.env.EMAIL}>`,
            to,
            subject,
            html,
        });
        console.log("Message sent:", info.messageId);
    } catch (error) {
        console.error("eror sending emails:", error);
    }
};
export default transporter;