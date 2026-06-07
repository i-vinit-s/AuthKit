function welcomeTemplate({ email }) {
  return {
    subject: "Welcome to AuthKit",

    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;">
        <h2>Welcome!</h2>

        <p>
          Your account (${email}) has been successfully created.
        </p>

        <p>
          Thanks for using AuthKit.
        </p>
      </div>
    `,
  };
}

module.exports = welcomeTemplate;
