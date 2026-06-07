const crypto = require("crypto");

const emailService = require("./email.service");
const verificationRepository = require("../repositories/verification.repository");

async function createVerification(user) {
  const token = crypto.randomBytes(32).toString("hex");

  await verificationRepository.create({
    userId: user.id,
    token,
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
  });

  await emailService.sendVerificationEmail(user.email, token);
}

module.exports = {
  createVerification,
};
