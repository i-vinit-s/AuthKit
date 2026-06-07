const collections = require("../config/collections");

async function findByProvider(provider, providerUserId) {
  return collections.oauthAccounts().findOne({
    provider,
    providerUserId,
  });
}

async function create(account) {
  return collections.oauthAccounts().insertOne(account);
}

async function findByUserId(userId) {
  return collections
    .oauthAccounts()
    .find({
      userId,
    })
    .toArray();
}

module.exports = {
  findByProvider,
  create,
  findByUserId,
};
