
import { sendMail } from "../utils/mailer.js";



 export const emailer  =  async(req, res) => {
    try {
        const { to, subject, html } = req.body;

        await sendMail(to, subject, html);  

        res.status(200).json({
            success: true,
            message: "Email sent successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to send email",
        });
    }
};

export default emailer; 