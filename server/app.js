const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const resumeRoutes = require("./routes/resumeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/resume", resumeRoutes);

module.exports = app;