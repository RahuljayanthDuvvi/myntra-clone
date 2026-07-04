import connection from "../server/connection.js";
import { sendMail } from "../utils/mailer.js";
import jwt from "jsonwebtoken";

const generateOTP = () => {
  let otp = "";
  for (let i = 0; i < 4; i++) {
    otp += Math.floor(Math.random() * 10);
  }
  return otp;
};



export const sendOtp = async (req, res) => {
  const { name, email, mobile } = req.body;

    const otp = generateOTP();

  const sql = `
    INSERT INTO user_regis (user_name, user_email, user_mobile, user_otp)
    VALUES (?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE user_otp = VALUES(user_otp)
  `;

  connection.query(sql, [name, email, mobile, otp], async (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Database error");
    }

    
    await sendMail(
      email,
      "Your OTP Code",
      `<h2>Your OTP is: ${otp}</h2>`
    );

    res.send("OTP saved & email sent");
  });
};

export const verifyOtp = (req, res) => {
  const { mobile, otp } = req.body;

  const sql = "SELECT * FROM user_regis WHERE user_mobile = ? AND user_otp = ?";

  connection.query(sql, [mobile, otp], (err, result) => {
    if (err) {
      console.log(err);
      return res.json({ status: "error" });
    }

    if (result.length > 0) {
      const user = result[0];

      
      const token = jwt.sign(
        { id: user.user_id },   
        "secretkey",
        { expiresIn: "1d" }
      );  

      res.json({
  status: "success",
  token,
  user: {
    id: user.user_id,
    name: user.user_name,
    email: user.user_email,
    mobile: user.user_mobile
  }
});
    } else {
      res.json({ status: "failed" });
    }
  });
};