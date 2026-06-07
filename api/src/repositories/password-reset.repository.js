const collections = require("../config/collections");

async function create(data) {
  return collections.passwordResetTokens().insertOne(data);
}

async function findByToken(token) {
  return collections.passwordResetTokens().findOne({ token });
}

async function deleteById(id) {
  return collections.passwordResetTokens().deleteOne({ _id: id });
}

module.exports = {
  create,
  findByToken,
  deleteById,
};
