const express = require("express");
const auth = require("../middleware/auth");

const {
  verifyAccessToken,
  createTokenPair,
} = require("../services/jwt.service");
const { sha256 } = require("../utils/crypto");
const { decrypt } = require("../utils/encryption");
const mfaService = require("../services/mfa.service");
const userRepository = require("../repositories/user.repository");
const sessionRepository = require("../repositories/session.repository");

const router = express.Router();

router.post("/setup", auth, async (req, res) => {
  try {
    const user = await userRepository.findById(req.user.sub);
    const setup = await mfaService.generateSetup(user);
    await userRepository.updateMFA(user._id, {
      pendingMFASecret: setup.secret,
    });

    return res.json({
      success: true,
      data: setup,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to setup MFA",
    });
  }
});

router.post("/verify-setup", auth, async (req, res) => {
  try {
    const token = req.body?.token;

    if (!token) {
      return res.status(400).json({
        success: false,
        message: "Token is required",
      });
    }
    const user = await userRepository.findById(req.user.sub);
    const valid = mfaService.verifyToken(user.pendingMFASecret, token);

    if (!valid) {
      return res.status(400).json({
        success: false,
        message: "Invalid token",
      });
    }

    const backupCodes = mfaService.generateBackupCodes();

    const secureData = await mfaService.prepareMFAData(
      user.pendingMFASecret,
      backupCodes,
    );

    await userRepository.updateMFA(user._id, {
      mfaEnabled: true,
      mfaSecret: secureData.encryptedSecret,
      pendingMFASecret: null,
      backupCodes: secureData.hashedCodes,
    });

    return res.json({
      success: true,
      backupCodes,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Verification failed",
    });
  }
});

router.post("/verify", async (req, res) => {
  try {
    const { challengeToken, token } = req.body;

    if (!challengeToken || !token) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const payload = verifyAccessToken(challengeToken);

    if (payload.type !== "mfa_challenge") {
      return res.status(401).json({
        success: false,
        message: "Invalid challenge token",
      });
    }

    const user = await userRepository.findById(payload.sub);
    const secret = decrypt(user.mfaSecret);
    const valid = mfaService.verifyToken(secret, token);

    if (!valid) {
      return res.status(400).json({
        success: false,
        message: "Invalid MFA code",
      });
    }

    const tokens = createTokenPair(user);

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
      data: {
        accessToken: tokens.accessToken,

        refreshToken: tokens.refreshToken,
      },
    });
  } catch (error) {
    console.error(error);

    return res.status(401).json({
      success: false,
      message: "Invalid challenge",
    });
  }
});

router.post("/disable", auth, async (req, res) => {
  try {
    await userRepository.updateMFA(req.user.sub, {
      mfaEnabled: false,
      mfaSecret: null,
      backupCodes: [],
    });

    return res.json({
      success: true,
      message: "MFA disabled",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
    });
  }
});

module.exports = router;