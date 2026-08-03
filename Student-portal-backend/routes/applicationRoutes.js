const express = require("express");
const router = express.Router();
const Application = require("../models/Application");

// Apply Job
router.post("/", async (req, res) => {
  const application = new Application(req.body);
  await application.save();
  res.json(application);
});

// Get User Applications
router.get("/:userId", async (req, res) => {
  const applications = await Application.find({ userId: req.params.userId })
    .populate("jobId");
  res.json(applications);
});

module.exports = router;