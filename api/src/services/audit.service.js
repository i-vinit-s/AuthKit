const auditRepository = require("../repositories/audit.repository");

async function log({ userId, action, req }) {
  return auditRepository.create({
    userId,
    action,
    ip: req.ip,
    userAgent: req.headers["user-agent"],
    createdAt: new Date(),
  });
}

module.exports = {
  log,
};
