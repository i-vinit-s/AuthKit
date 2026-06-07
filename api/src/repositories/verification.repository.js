const { ObjectId } = require("mongodb");
const collections = require("../config/collections");

async function create(token) {
  return collections.verificationTokens().insertOne(token);
}

async function findByToken(token) {
  return collections.verificationTokens().findOne({ token });
}

async function deleteById(id) {
  return collections.verificationTokens().deleteOne({
    _id: new ObjectId(id),
  });
}

module.exports = {
  create,
  findByToken,
  deleteById,
};
