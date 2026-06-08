const { getDB } = require("./db");

const collections = {
  users: () => getDB().collection("users"),
  sessions: () => getDB().collection("sessions"),
  oauthAccounts: () => getDB().collection("oauth_accounts"),
  auditLogs: () => getDB().collection("audit_logs"),
  verificationTokens: () => getDB().collection("verification_tokens"),
  passwordResetTokens: () => getDB().collection("password_reset_tokens"),
  oauthAccounts: () => getDB().collection("oauth_accounts"),
  apiKeys: () => getDB().collection("api_keys"),
  magicLinkTokens: () => getDB().collection("magic_link_tokens"),
};

module.exports = collections;
