const crypto = require("crypto");

const emailService = require("./email.service");
const passwordResetRepository = require("../repositories/password-reset.repository");``

async function createResetToken(user) {
  const token = crypto.randomBytes(32).toString("hex");

  await passwordResetRepository.create({
    userId: user._id,
    token,
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 60 * 60 * 1000),
  });

  await emailService.sendPasswordResetEmail(user.email, token);
  return token;
}

module.exports = {
  createResetToken,
};
