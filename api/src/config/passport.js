const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;

const env = require("./env");

passport.use(
  new GoogleStrategy(
    {
      clientID: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      callbackURL: env.GOOGLE_CALLBACK_URL,
    },

    async (accessToken, refreshToken, profile, done) => {
      try {
        return done(null, {
          profile,
          accessToken,
          refreshToken,
        });
      } catch (error) {
        return done(error);
      }
    },
  ),
);

module.exports = passport;
