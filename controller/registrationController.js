const Registration = require("../model/registrationModel");
const nodemailer = require("nodemailer");

let registrationController = async (req, res) => {
  const { name, email, password } = req.body;
  let user = new Registration({
    name,
    email,
    password,
  });
  user.save();
  // email verification using nodemailer
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // Use true for port 465, false for port 587
    auth: {
      user: "shiihabhosen@gmail.com",
      // Use your Gmail account with App Password (enable 2FA first)
      pass:"pxxgbgeipjueqtqy",
    },
  });
  
  try {
    const info = await transporter.sendMail({
      from: '"Email Verification" <shiihabhosen@gmail.com>',
      to: email,
      subject: "Email Verification for Registration",
      html: '<!doctypehtml><body style=margin:0;padding:0;font-family:Arial,Helvetica,sans-serif;background-color:#f4f6f8><table align=center cellpadding=0 cellspacing=0 style="max-width:600px;margin:20px auto;background-color:#fff;border-radius:8px;padding:30px"width=100%><tr><td style=text-align:center><h2 style=color:#333;margin-bottom:10px>Verify Your Email Address</h2><p style=color:#555;font-size:14px;line-height:22px;margin-bottom:25px>Thank you for signing up! Please confirm your email address by clicking the button below.<tr><td align=center><a href={{verification_link}} style="display:inline-block;padding:12px 25px;background-color:#4caf50;color:#fff;text-decoration:none;border-radius:5px;font-size:14px;font-weight:700">Verify Email</a><tr><td style=padding-top:30px;text-align:center><p style=font-size:12px;color:#888;line-height:18px>If you did not create an account, no further action is required.<p style=font-size:12px;color:#aaa;margin-top:15px>© 2026 Your Company Name. All rights reserved.</table>',
    });
    console.log("Message sent:", info.messageId);
  } catch (error) {
    console.log("Email send error:", error.message);
  }
  res.send(user);
};

module.exports = registrationController;
