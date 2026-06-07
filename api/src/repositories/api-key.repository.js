const { ObjectId } = require("mongodb");

const collections = require("../config/collections");

async function create(data) {
  return collections.apiKeys().insertOne(data);
}

async function findByUserId(userId) {
  return collections
    .apiKeys()
    .find({
      userId: new ObjectId(userId),
    })
    .toArray();
}

async function findByHash(keyHash) {
  return collections.apiKeys().findOne({
    keyHash,
  });
}

async function deleteById(id) {
  return collections.apiKeys().deleteOne({
    _id: new ObjectId(id),
  });
}

module.exports = {
  create,
  findByUserId,
  findByHash,
  deleteById,
};
