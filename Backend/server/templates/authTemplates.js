const baseTemplate = require("./baseTemplate");

const otpEmailTemplate = ({ name, otp }) =>
  baseTemplate({
    title: "Verify your account",
    preview: "One time password",
    content: `
      <p>Hello ${name},</p>
      <p>Your OTP for MahaLaxmi Furniture is:</p>
      <div style="font-size:32px;font-weight:700;letter-spacing:8px;padding:18px 24px;background:#f3ebe3;border-radius:14px;display:inline-block;margin:8px 0 16px;">
        ${otp}
      </div>
      <p>This code expires in 10 minutes.</p>
      <p>If you did not request this, please ignore this email.</p>
    `,
  });

const loginAlertTemplate = ({ name, email, loginTime }) =>
  baseTemplate({
    title: "New login detected",
    preview: "Account activity alert",
    content: `
      <p>Hello ${name},</p>
      <p>Your account was just accessed successfully.</p>
      <p><strong>Email:</strong> ${email}<br /><strong>Time:</strong> ${loginTime}</p>
      <p>If this was not you, reset your password immediately and review access to your mailbox.</p>
    `,
  });

module.exports = { loginAlertTemplate, otpEmailTemplate };
