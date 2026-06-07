const express = require("express");

const auth = require("../middleware/auth");
const { generateApiKey } = require("../services/api-key.service");
const apiKeyRepository = require("../repositories/api-key.repository");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Name required",
    });
  }

  const { apiKey, hash } = generateApiKey();

  await apiKeyRepository.create({
    userId: req.user.sub,
    name,
    keyHash: hash,
    lastUsedAt: null,
    createdAt: new Date(),
  });

  return res.json({
    success: true,
    apiKey,
  });
});

router.get("/", auth, async (req, res) => {
  const keys = await apiKeyRepository.findByUserId(req.user.sub);

  return res.json({
    success: true,
    data: keys.map((key) => ({
      id: key._id,
      name: key.name,
      lastUsedAt: key.lastUsedAt,
      createdAt: key.createdAt,
    })),
  });
});

router.delete("/:id", auth, async (req, res) => {
  await apiKeyRepository.deleteById(req.params.id);

  return res.json({
    success: true,
  });
});

module.exports = router;