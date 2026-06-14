const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(helmet());
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "https://college-portal-frontend-git-main-himakshi-s-projects.vercel.app",
    "https://college-portal-frontend-imdt4ni38-himakshi-s-projects.vercel.app"
  ],
  credentials: true
}));
app.use(express.json());

// Routes
app.use("/api/auth",       require("./routes/auth"));
app.use("/api/students",   require("./routes/students"));
app.use("/api/faculty",    require("./routes/faculty"));
app.use("/api/notices",    require("./routes/notices"));
app.use("/api/courses",    require("./routes/courses"));
app.use("/api/admissions", require("./routes/admissions"));
app.use("/api/grievances", require("./routes/grievances"));
app.use("/api/attendance", require("./routes/attendance"));
app.use("/api/results",    require("./routes/results"));

app.get("/", (req, res) => {
  res.json({ message: "College Portal API is running" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));