const argon2 = require("argon2");
const { sha256 } = require("../utils/crypto");
const userRepository = require("../repositories/user.repository");
const sessionRepository = require("../repositories/session.repository");
const { createTokenPair, generateMFAChallengeToken } = require("./jwt.service");

async function registerUser({ email, password }) {
  const existingUser = await userRepository.findByEmail(email);

  if (existingUser) {
    throw new Error("EMAIL_ALREADY_EXISTS");
  }

  const passwordHash = await argon2.hash(password);

  const user = {
    email: email.toLowerCase(),
    passwordHash,
    emailVerified: false,
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const result = await userRepository.create(user);

  return {
    id: result.insertedId,
    email: user.email,
  };
}

async function loginUser({ email, password }) {
  const user = await userRepository.findByEmail(email);

  if (!user) {
    throw new Error("INVALID_CREDENTIALS");
  }

  if (!user.passwordHash) {
    throw new Error("PASSWORD_LOGIN_NOT_AVAILABLE");
  }

  const valid = await argon2.verify(user.passwordHash, password);

  if (!valid) {
    throw new Error("INVALID_CREDENTIALS");
  }

  if (user.mfaEnabled) {
    const challengeToken = generateMFAChallengeToken(user);

    return {
      mfaRequired: true,
      challengeToken,
    };
  }

  const { accessToken, refreshToken, tokenFamily } = createTokenPair(user);

  await sessionRepository.create({
    userId: user._id,
    tokenFamily,
    tokenHash: sha256(refreshToken),
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  return {
    accessToken,
    refreshToken,
    user: {
      id: user._id,
      email: user.email,
    },
  };
}

module.exports = {
  registerUser,
  loginUser,
};
