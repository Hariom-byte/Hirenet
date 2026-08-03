const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const connectDb = require("./config/db");
const dashboardRoute = require("./routes/dashboardRoutes");
const interviewRoute = require("./routes/interview");




connectDb();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/interviews", interviewRoute);
app.use("/api/dashboard", dashboardRoute);
app.use("/api/jobs", require("./routes/jobRoutes"));
app.use("/api/applications", require("./routes/applicationRoutes"));



app.listen(5000, () => console.log("Server running on port 5000"));