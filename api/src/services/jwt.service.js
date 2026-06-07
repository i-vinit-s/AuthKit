const jwt = require("jsonwebtoken");
const { v4: uuid } = require("uuid");

const env = require("../config/env");

function generateAccessToken(user) {
  return jwt.sign(
    {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
      type: "access",
      jti: uuid(),
    },
    env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: "15m",
    },
  );
}

function generateRefreshToken(user, tokenFamily) {
  return jwt.sign(
    {
      sub: user._id.toString(),
      tokenFamily,
      type: "refresh",
      jti: uuid(),
    },
    env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: "7d",
    },
  );
}

function createTokenPair(user) {
  const tokenFamily = uuid();

  const accessToken = generateAccessToken(user);

  const refreshToken = generateRefreshToken(user, tokenFamily);

  return {
    accessToken,
    refreshToken,
    tokenFamily,
  };
}

function verifyAccessToken(token) {
  return jwt.verify(token, env.ACCESS_TOKEN_SECRET);
}

function verifyRefreshToken(token) {
  return jwt.verify(token, env.REFRESH_TOKEN_SECRET);
}

function generateMFAChallengeToken(user) {
  return jwt.sign(
    {
      sub: user._id.toString(),
      type: "mfa_challenge",
    },
    env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: "5m",
    },
  );
}

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  createTokenPair,
  verifyAccessToken,
  verifyRefreshToken,
  generateMFAChallengeToken,
};
