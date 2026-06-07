function verificationTemplate({ email, verificationUrl }) {
  return {
    subject: "Verify your email address",

    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;">
        <h2>Welcome to AuthKit</h2>

        <p>Hello ${email},</p>

        <p>Please verify your email address by clicking the button below.</p>

        <a
          href="${verificationUrl}"
          style="
            display:inline-block;
            padding:12px 20px;
            background:#111827;
            color:white;
            text-decoration:none;
            border-radius:8px;
          "
        >
          Verify Email
        </a>

        <p style="margin-top:20px;">
          If you did not create this account, you can ignore this email.
        </p>
      </div>
    `,
  };
}

module.exports = verificationTemplate;
