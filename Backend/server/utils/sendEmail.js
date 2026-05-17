const { transporter } = require("../config/mailer");

const sendEmail = async (to, subject, html) => {
  await transporter.sendMail({
    from: `"MahaLaxmi Furniture" <${process.env.SMTP_EMAIL}>`,
    to,
    subject,
    html,
  });
};

module.exports = sendEmail;
