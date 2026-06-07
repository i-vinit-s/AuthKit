const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} = require("./jwt.service");
const { sha256 } = require("../utils/crypto");
const userRepository = require("../repositories/user.repository");
const sessionRepository = require("../repositories/session.repository");

async function refreshToken(refreshToken) {
  const payload = verifyRefreshToken(refreshToken);
  const tokenHash = sha256(refreshToken);
  const session = await sessionRepository.findByTokenHash(tokenHash);

  if (!session) {
    throw new Error("TOKEN_REUSE_DETECTED");
  }

  const user = await userRepository.findById(payload.sub);

  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }

  const newRefreshToken = generateRefreshToken(user, session.tokenFamily);
  const newAccessToken = generateAccessToken(user);
  await sessionRepository.updateTokenHash(session._id, sha256(newRefreshToken));

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
}

module.exports = {
  refreshToken,
};
