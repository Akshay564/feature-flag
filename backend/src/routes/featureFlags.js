import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, "../data/db.json");

// Read feature flags from db.json
const readFeatureFlags = () => {
  try {
    const data = fs.readFileSync(DB_PATH, "utf8");
    return JSON.parse(data)["feature-flags"];
  } catch (error) {
    console.error("Error reading feature flags:", error);
    return {};
  }
};

// Write feature flags to db.json
const writeFeatureFlags = (flags) => {
  try {
    const data = { "feature-flags": flags };
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error("Error writing feature flags:", error);
    return false;
  }
};

// Get all feature flags
router.get("/", (req, res) => {
  const flags = readFeatureFlags();
  res.json(flags);
});

// Update a single feature flag
router.patch("/:flagName", (req, res) => {
  const { flagName } = req.params;
  const { enabled } = req.body;

  if (typeof enabled !== "boolean") {
    return res.status(400).json({ error: "Enabled must be a boolean value" });
  }

  const flags = readFeatureFlags();
  flags[flagName] = enabled;

  if (writeFeatureFlags(flags)) {
    res.json({ [flagName]: enabled });
  } else {
    res.status(500).json({ error: "Failed to update feature flag" });
  }
});

// Create a new feature flag
router.post("/", (req, res) => {
  const { flagName, enabled } = req.body;

  if (!flagName || typeof enabled !== "boolean") {
    return res.status(400).json({ error: "Invalid feature flag data" });
  }

  const flags = readFeatureFlags();

  if (flags[flagName] !== undefined) {
    return res.status(409).json({ error: "Feature flag already exists" });
  }

  flags[flagName] = enabled;

  if (writeFeatureFlags(flags)) {
    res.status(201).json({ [flagName]: enabled });
  } else {
    res.status(500).json({ error: "Failed to create feature flag" });
  }
});

// Delete a feature flag
router.delete("/:flagName", (req, res) => {
  const { flagName } = req.params;
  const flags = readFeatureFlags();

  if (flags[flagName] === undefined) {
    return res.status(404).json({ error: "Feature flag not found" });
  }

  delete flags[flagName];

  if (writeFeatureFlags(flags)) {
    res.json({ message: "Feature flag deleted successfully" });
  } else {
    res.status(500).json({ error: "Failed to delete feature flag" });
  }
});

export default router;
