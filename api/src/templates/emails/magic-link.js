function magicLinkTemplate({ url }) {
  return {
    subject: "Sign in to AuthKit",

    html: `
      <div style="font-family:Arial,sans-serif">

        <h2>Magic Login Link</h2>

        <p>
          Click below to sign in.
        </p>

        <a
          href="${url}"
          style="
            display:inline-block;
            padding:12px 20px;
            background:#111827;
            color:white;
            text-decoration:none;
            border-radius:8px;
          "
        >
          Sign In
        </a>

        <p>
          This link expires in
          15 minutes.
        </p>

      </div>
    `,
  };
}

module.exports = magicLinkTemplate;
