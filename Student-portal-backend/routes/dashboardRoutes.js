const express = require("express");
const router = express.Router();

const Job = require("../models/Job");
const User = require("../models/User");
const Application = require("../models/Application");

router.get("/", async (req, res) => {
  try {
    const applied = await Application.countDocuments({ status: "Applied" });
    const selected = await Application.countDocuments({ status: "Selected" });
    const pending = await Application.countDocuments({ status: "Pending" });
    const rejected = await Application.countDocuments({ status: "Rejected" });

    res.status(200).json({
      applied,
      selected,
      pending,
      rejected
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;