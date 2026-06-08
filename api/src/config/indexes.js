const collections = require("./collections");

async function createIndexes() {
  await collections.users().createIndex({ email: 1 }, { unique: true });

  await collections
    .verificationTokens()
    .createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });

  await collections
    .passwordResetTokens()
    .createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  
  await collections.oauthAccounts().createIndex(
    {
      provider: 1,
      providerUserId: 1,
    },
    {
      unique: true,
    },
  );

  await collections.apiKeys().createIndex({
    userId: 1,
  });

  await collections.magicLinkTokens().createIndex(
    {
      expiresAt: 1,
    },
    {
      expireAfterSeconds: 0,
    },
  );

  console.log("[DB] - Database indexes ready");
}

module.exports = createIndexes;
