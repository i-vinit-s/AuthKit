const speakeasy = require("speakeasy");
const QRCode = require("qrcode");
const crypto = require("crypto");
const argon2 = require("argon2");

const { encrypt } = require("../utils/encryption");

async function generateSetup(user) {
  const secret = speakeasy.generateSecret({
    name: `AuthKit (${user.email})`,
    issuer: "AuthKit",
    length: 32,
  });

  const qrCode = await QRCode.toDataURL(secret.otpauth_url);

  return {
    secret: secret.base32,
    qrCode,
  };
}

function verifyToken(secret, token) {
  return speakeasy.totp.verify({
    secret,
    encoding: "base32",
    token,
    window: 1,
  });
}

function generateBackupCodes() {
  const codes = [];

  for (let i = 0; i < 10; i++) {
    codes.push(crypto.randomBytes(4).toString("hex").toUpperCase());
  }

  return codes;
}

async function prepareMFAData(secret, backupCodes) {
  const hashedCodes = await Promise.all(
    backupCodes.map((code) => argon2.hash(code)),
  );

  return {
    encryptedSecret: encrypt(secret),

    hashedCodes,
  };
}

module.exports = {
  generateSetup,
  verifyToken,
  generateBackupCodes,
  prepareMFAData,
};
