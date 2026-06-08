const collections = require("../config/collections");

async function create(data) {
  return collections.magicLinkTokens().insertOne(data);
}

async function findByToken(token) {
  return collections.magicLinkTokens().findOne({
    token,
  });
}

async function deleteById(id) {
  return collections.magicLinkTokens().deleteOne({
    _id: id,
  });
}

module.exports = {
  create,
  findByToken,
  deleteById,
};
