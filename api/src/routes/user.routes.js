const argon2 = require("argon2");
const express = require("express");
const { ObjectId } = require("mongodb");

const auth = require("../middleware/auth");
const userRepository = require("../repositories/user.repository");
const sessionRepository = require("../repositories/session.repository");
const { changePasswordSchema } = require("../validators/auth.validator");

const router = express.Router();

router.get("/me", auth, async (req, res) => {
  try {
    const user = await userRepository.findById(req.user.sub);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.json({
      success: true,
      data: {
        id: user._id,
        email: user.email,
        role: user.role,
        emailVerified: user.emailVerified,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

router.get("/sessions", auth, async (req, res) => {
  try {
    const sessions = await sessionRepository.getUserSessions(req.user.sub);

    return res.json({
      success: true,
      data: sessions,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

router.delete("/sessions/:id", auth, async (req, res) => {
  try {
    await sessionRepository.revokeSession(new ObjectId(req.params.id));

    return res.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

router.delete("/sessions", auth, async (req, res) => {
  try {
    await sessionRepository.revokeAllSessions(req.user.sub);

    return res.json({
      success: true,
      message: "All sessions revoked",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

router.post("/change-password", auth, async (req, res) => {
  try {
    const body = changePasswordSchema.parse(req.body);
    const user = await userRepository.findById(req.user.sub);
    const valid = await argon2.verify(user.passwordHash, body.currentPassword);

    if (!valid) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }

    const passwordHash = await argon2.hash(body.newPassword);

    await userRepository.updatePassword(user._id, passwordHash);

    await auditService.log({
      userId: user._id,
      action: "password_changed",
      req,
    });

    return res.json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

module.exports = router;
