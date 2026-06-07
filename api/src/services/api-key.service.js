const crypto = require("crypto");

function generateApiKey() {
  const raw = crypto.randomBytes(32).toString("hex");
  const apiKey = `ak_live_${raw}`;
  const hash = crypto.createHash("sha256").update(apiKey).digest("hex");

  return {
    apiKey,
    hash,
  };
}

module.exports = {
  generateApiKey,
};
