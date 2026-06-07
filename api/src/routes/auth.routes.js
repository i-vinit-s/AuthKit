const argon2 = require("argon2");
const express = require("express");

const {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} = require("../validators/auth.validator");
const authService = require("../services/auth.service");
const emailService = require("../services/email.service");
const auditService = require("../services/audit.service");
const refreshService = require("../services/refresh.service");
const { loginRateLimit } = require("../middleware/rate-limit");
const userRepository = require("../repositories/user.repository");
const auditRepository = require("../repositories/audit.repository");
const { resetLoginLimit } = require("../services/rate-limit.service");
const verificationService = require("../services/verification.service");
const passwordResetService = require("../services/password-reset.service");
const verificationRepository = require("../repositories/verification.repository");
const passwordResetRepository = require("../repositories/password-reset.repository");

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const body = registerSchema.parse(req.body);

    const user = await authService.registerUser(body);

    await verificationService.createVerification(user);

    await auditRepository.create({
      action: "register",
      userId: user.id,
      ip: req.ip,
      userAgent: req.headers["user-agent"],
      createdAt: new Date(),
    });

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: user,
    });
  } catch (error) {
    if (error.message === "EMAIL_ALREADY_EXISTS") {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }

    if (error.name === "ZodError") {
      return res.status(400).json({
        success: false,
        errors: error.issues,
      });
    }

    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

router.post("/login", loginRateLimit, async (req, res) => {
  try {
    const body = loginSchema.parse(req.body);
    const result = await authService.loginUser(body);

    await resetLoginLimit(req.ip + ":" + body.email);

    await auditService.log({
      userId: result.user.id,
      action: "login_success",
      req,
    });

    return res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    if (error.message === "PASSWORD_LOGIN_NOT_AVAILABLE") {
      return res.status(400).json({
        success: false,
        message: "This account uses Google sign-in",
      });
    }
    if (error.message === "INVALID_CREDENTIALS") {
      await auditService.log({
        action: "login_failed",
        req,
      });
      
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

router.post("/refresh", async (req, res) => {
  try {
    const { refreshToken } = req.body;

    const result = await refreshService.refreshToken(refreshToken);

    return res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    if (error.message === "TOKEN_REUSE_DETECTED") {
      return res.status(401).json({
        success: false,
        message: "Refresh token reuse detected",
      });
    }

    return res.status(401).json({
      success: false,
      message: "Invalid refresh token",
    });
  }
});

router.post("/logout", async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const tokenHash = sha256(refreshToken);
    const session = await sessionRepository.findByTokenHash(tokenHash);

    if (session) {
      await sessionRepository.deleteById(session._id);
    }

    return res.json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

router.get("/verify-email/:token", async (req, res) => {
  try {
    const record = await verificationRepository.findByToken(req.params.token);

    if (!record) {
      return res.status(400).json({
        success: false,
        message: "Invalid verification token",
      });
    }

    await userRepository.verifyEmail(record.userId);
    await emailService.sendWelcomeEmail(user.email);
    await verificationRepository.deleteById(record._id);

    return res.json({
      success: true,
      message: "Email verified successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = forgotPasswordSchema.parse(req.body);
    const user = await userRepository.findByEmail(email);

    if (user) {
      await passwordResetService.createResetToken(user);
    }

    return res.json({
      success: true,
      message: "If an account exists, a reset email has been sent",
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({
      success: false,
      message: "Invalid request",
    });
  }
});

router.post("/reset-password/:token", async (req, res) => {
  try {
    const body = resetPasswordSchema.parse(req.body);
    const record = await passwordResetRepository.findByToken(req.params.token);

    if (!record) {
      return res.status(400).json({
        success: false,
        message: "Invalid reset token",
      });
    }

    const passwordHash = await argon2.hash(body.password);

    await userRepository.updatePassword(record.userId, passwordHash);
    await passwordResetRepository.deleteById(record._id);

    return res.json({
      success: true,
      message: "Password reset successfully",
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
