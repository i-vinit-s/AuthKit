const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const express = require("express");

const passport = require("./config/passport");
const mfaRoutes = require("./routes/mfa.routes");
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const oauthRoutes = require("./routes/oauth.routes");
const healthRoutes = require("./routes/health.routes");
const apiKeyRoutes = require("./routes/api-key.routes");

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);

app.use(express.json());
app.use(passport.initialize());
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use("/health", healthRoutes);

app.get("/", (req, res) => {
  return res.json({
    success: true,
    service: "AuthKit API",
    version: "1.0.0",
  });
});
app.use("/auth", authRoutes);
app.use("/auth", oauthRoutes);
app.use("/user", userRoutes);
app.use("/mfa", mfaRoutes);
app.use("/api-keys", apiKeyRoutes);

module.exports = app;
