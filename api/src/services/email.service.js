const env = require("../config/env");
const resend = require("../config/resend");
const welcomeTemplate = require("../templates/emails/welcome");
const magicLinkTemplate = require("../templates/emails/magic-link");
const verificationTemplate = require("../templates/emails/verification");
const passwordResetTemplate = require("../templates/emails/password-reset");

async function sendEmail({ to, subject, html }) {
  return resend.emails.send({
    from: env.EMAIL_FROM,
    to,
    subject,
    html,
  });
}

async function sendVerificationEmail(email, token) {
  const verificationUrl = `${process.env.API_URL}/auth/verify-email/${token}`;

  const template = verificationTemplate({
    email,
    verificationUrl,
  });

  return sendEmail({
    to: email,
    subject: template.subject,
    html: template.html,
  });
}

async function sendPasswordResetEmail(email, token) {
  const resetUrl = `${process.env.API_URL}/auth/reset-password/${token}`;

  const template = passwordResetTemplate({
    resetUrl,
  });

  return sendEmail({
    to: email,
    subject: template.subject,
    html: template.html,
  });
}

async function sendWelcomeEmail(email) {
  const template = welcomeTemplate({
    email,
  });

  return sendEmail({
    to: email,
    subject: template.subject,
    html: template.html,
  });
}

async function sendMagicLink(email, token) {
  const url = `${process.env.API_URL}/auth/magic-link/${token}`;

  const template = magicLinkTemplate({
    url,
  });

  return sendEmail({
    to: email,
    subject: template.subject,
    html: template.html,
  });
}

module.exports = {
  sendEmail,
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendWelcomeEmail,
  sendMagicLink,
};
