const collections = require("../config/collections");

async function create(session) {
  return collections.sessions().insertOne(session);
}

async function findByTokenHash(tokenHash) {
  return collections.sessions().findOne({
    tokenHash,
  });
}

async function updateTokenHash(id, tokenHash) {
  return collections.sessions().updateOne(
    { _id: id },
    {
      $set: {
        tokenHash,
        updatedAt: new Date(),
      },
    },
  );
}

async function deleteById(id) {
  return collections.sessions().deleteOne({
    _id: id,
  });
}

async function deleteByUserId(userId) {
  return collections.sessions().deleteMany({
    userId,
  });
}

async function findByFamily(tokenFamily) {
  return collections.sessions().find({ tokenFamily }).toArray();
}

async function deleteByFamily(tokenFamily) {
  return collections.sessions().deleteMany({
    tokenFamily,
  });
}

async function getUserSessions(userId) {
  return collections
    .sessions()
    .find({
      userId,
      isRevoked: false,
    })
    .sort({ createdAt: -1 })
    .toArray();
}

async function revokeSession(id) {
  return collections.sessions().updateOne(
    { _id: id },
    {
      $set: {
        isRevoked: true,
      },
    },
  );
}

async function revokeAllSessions(userId) {
  return collections.sessions().updateMany(
    { userId },
    {
      $set: {
        isRevoked: true,
      },
    },
  );
}

async function revokeOtherSessions(userId, currentTokenFamily) {
  return collections.sessions().updateMany(
    {
      userId,
      tokenFamily: {
        $ne: currentTokenFamily,
      },
    },
    {
      $set: {
        isRevoked: true,
      },
    },
  );
}

module.exports = {
  create,
  findByTokenHash,
  updateTokenHash,
  deleteById,
  deleteByUserId,
  findByFamily,
  deleteByFamily,
  getUserSessions,
  revokeSession,
  revokeAllSessions,
  revokeOtherSessions,
};
