const collections = require("../config/collections");

async function create(log) {
  return collections.auditLogs().insertOne(log);
}

module.exports = {
  create,
};
