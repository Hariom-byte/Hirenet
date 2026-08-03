const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema({
  company: { type: String, required: true },
  date: { type: Date, required: true },
  mode: { type: String, enum: ["Online", "Offline"], required: true },
  status: {
    type: String,
    enum: ["Upcoming", "Scheduled", "Completed"],
    default: "Upcoming"
  }
}, { timestamps: true });

module.exports = mongoose.model("Interview", interviewSchema);