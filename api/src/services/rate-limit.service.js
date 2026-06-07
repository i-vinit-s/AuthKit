const { RateLimiterMongo } = require("rate-limiter-flexible");

const { getDB } = require("../config/db");

let loginLimiter;
let forgotPasswordLimiter;

function initializeRateLimiters() {
  const db = getDB();

  loginLimiter = new RateLimiterMongo({
    storeClient: db,
    keyPrefix: "login_fail",
    points: 5,
    duration: 15 * 60,
  });

  forgotPasswordLimiter = new RateLimiterMongo({
    storeClient: db,
    keyPrefix: "forgot_password",
    points: 3,
    duration: 60 * 60,
  });
}

async function resetLoginLimit(key) {
  return loginLimiter.delete(key);
}

module.exports = {
  initializeRateLimiters,
  resetLoginLimit,
  getLoginLimiter: () => loginLimiter,
  getForgotPasswordLimiter: () => forgotPasswordLimiter,
};
