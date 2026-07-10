const transporter = require("../config/mailer");


  // Send account credentials to newly created user

console.log("CLIENT_URL=", process.env.CLIENT_URL)
const sendCredentialsEmail = async ({
  name,
  email,
  password,
  loginUrl,
}) => {
  try {
    const mailOptions = {
      from: `"Admin Team" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your Account Has Been Created",

      html: `
      <div style="font-family:Arial,sans-serif;max-width:650px;margin:auto;padding:20px;border:1px solid #ddd">

        <h2 style="color:#0d6efd;">
          Welcome ${name}
        </h2>

        <p>
          Your account has been created successfully.
        </p>

        <table style="border-collapse:collapse;width:100%">
          <tr>
            <td><strong>Email</strong></td>
            <td>${email}</td>
          </tr>

          <tr>
            <td><strong>Temporary Password</strong></td>
            <td>${password}</td>
          </tr>

          <tr>
            <td><strong>Login URL</strong></td>
            <td>
              <a href="${loginUrl}">
                ${loginUrl}
              </a>
            </td>
          </tr>
        </table>

        <br>

        <p style="color:red;">
          Please login and change your password immediately.
        </p>

        <hr>

        <small>
          Enterprise User Management System
        </small>

      </div>
     ` ,
    };

    await transporter.sendMail(mailOptions);

    console.log(" Credential email sent successfully");
  } catch (error) {
    console.error(" Email Sending Failed");
    console.error(error.message);
    throw error;
  }
};


//  Send password reset email

const sendResetPasswordEmail = async ({
  name,
  email,
  password,
  loginUrl,
}) => {
  try {
    const mailOptions = {
      from: `"Admin Team" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Password Reset",

      html: `
      <div style="font-family:Arial">

        <h2>Hello ${name}</h2>

        <p>Your password has been reset successfully.</p>

        <p>
          <strong>New Temporary Password:</strong>
          ${password}
        </p>

        <p>
          Login Here:
          <a href="${loginUrl}">
            ${loginUrl}
          </a>
        </p>

        <p style="color:red">
          Please change your password after login.
        </p>

      </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    console.log(" Reset password email sent");
  } catch (error) {
    console.error(error);
    throw error;
  }
};

module.exports = {
  sendCredentialsEmail,
  sendResetPasswordEmail,
};