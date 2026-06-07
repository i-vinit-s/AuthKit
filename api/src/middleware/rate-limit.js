const { getLoginLimiter } = require("../services/rate-limit.service");

async function loginRateLimit(req, res, next) {
  try {
    const key = req.ip + ":" + req.body.email;

    await getLoginLimiter().consume(key);

    next();
  } catch {
    return res.status(429).json({
      success: false,
      message: "Too many login attempts. Try again later.",
    });
  }
}

module.exports = {
  loginRateLimit,
};
