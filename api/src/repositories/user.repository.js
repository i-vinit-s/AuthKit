const { ObjectId } = require("mongodb");
const collections = require("../config/collections");

async function findByEmail(email) {
  return collections.users().findOne({
    email: email.toLowerCase(),
  });
}

async function findById(id) {
  return collections.users().findOne({
    _id: new ObjectId(id),
  });
}

async function create(userData) {
  const result = await collections.users().insertOne(userData);

  return result;
}

async function verifyEmail(userId) {
  return collections.users().updateOne(
    {
      _id: new ObjectId(userId),
    },
    {
      $set: {
        emailVerified: true,
        updatedAt: new Date(),
      },
    },
  );
}

async function updatePassword(userId, passwordHash) {
  return collections.users().updateOne(
    {
      _id: new ObjectId(userId),
    },
    {
      $set: {
        passwordHash,
        updatedAt: new Date(),
      },
    },
  );
}

async function updateMFA(userId, data) {
  return collections.users().updateOne(
    {
      _id: new ObjectId(userId),
    },
    {
      $set: {
        ...data,
        updatedAt: new Date(),
      },
    },
  );
}

module.exports = {
  findByEmail,
  findById,
  create,
  verifyEmail,
  updatePassword,
  updateMFA,
};
