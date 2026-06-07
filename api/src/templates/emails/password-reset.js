function passwordResetTemplate({ resetUrl }) {
  return {
    subject: "Reset your password",

    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;">
        <h2>Password Reset</h2>

        <p>We received a request to reset your password.</p>

        <a
          href="${resetUrl}"
          style="
            display:inline-block;
            padding:12px 20px;
            background:#dc2626;
            color:white;
            text-decoration:none;
            border-radius:8px;
          "
        >
          Reset Password
        </a>

        <p>This link expires in 1 hour.</p>
      </div>
    `,
  };
}

module.exports = passwordResetTemplate;
