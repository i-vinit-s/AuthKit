const userRepository = require("../repositories/user.repository");
const oauthRepository = require("../repositories/oauth.repository");

async function findOrCreateUser(provider, profile) {
  const providerUserId = profile.id;

  const existingAccount = await oauthRepository.findByProvider(
    provider,
    providerUserId,
  );

  if (existingAccount) {
    return userRepository.findById(existingAccount.userId);
  }

  const email = profile.emails?.[0]?.value;
  let user = await userRepository.findByEmail(email);

  if (!user) {
    const result = await userRepository.create({
      email,
      role: "user",
      emailVerified: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    user = await userRepository.findById(result.insertedId);
  }

  await oauthRepository.create({
    userId: user._id,
    provider,
    providerUserId,
    email,
    createdAt: new Date(),
  });

  return user;
}

module.exports = {
  findOrCreateUser,
};
