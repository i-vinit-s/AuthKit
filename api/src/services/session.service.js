const sessionRepository = require("../repositories/session.repository");

async function revokeFamily(tokenFamily) {
  return sessionRepository.deleteByFamily(tokenFamily);
}

module.exports = {
  revokeFamily,
};
