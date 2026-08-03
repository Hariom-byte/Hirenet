const express = require("express");
const router = express.Router();
const Interview = require("../models/Interview");

// CREATE Interview
router.post("/", async (req, res) => {
  try {
    const newInterview = new Interview(req.body);
    await newInterview.save();
    res.status(201).json(newInterview);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET All Interviews
router.get("/", async (req, res) => {
  try {
    const interviews = await Interview.find().sort({ date: 1 });
    res.status(200).json(interviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;