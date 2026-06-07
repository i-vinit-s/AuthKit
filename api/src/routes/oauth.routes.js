const express = require("express");
const passport = require("passport");

const { sha256 } = require("../utils/crypto");
const jwtService = require("../services/jwt.service");
const oauthService = require("../services/oauth.service");
const sessionRepository = require("../repositories/session.repository");

const router = express.Router();

router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  }),
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
  }),

  async (req, res) => {
    const user = await oauthService.findOrCreateUser(
      "google",
      req.user.profile,
    );
    const tokens = jwtService.createTokenPair(user);

    await sessionRepository.create({
      userId: user._id,
      tokenFamily: tokens.tokenFamily,
      tokenHash: sha256(tokens.refreshToken),
      userAgent: req.headers["user-agent"],
      ipAddress: req.ip,
      isRevoked: false,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return res.json({
      success: true,
      data: tokens,
    });
  },
);

module.exports = router;
