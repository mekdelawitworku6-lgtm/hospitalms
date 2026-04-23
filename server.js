const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

// routes
const authRoutes = require("./routes/auth.routes");
const hospitalRoutes = require("./routes/hospital.routes");
const doctorRoutes = require("./routes/doctor.routes");
const labRoutes = require("./routes/lab.routes");
const searchRoutes = require("./routes/search.routes");
const appointmentRoutes = require("./routes/appointment.routes");

// connect database
connectDB();

const app = express();

// ✅ middleware FIRST
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Healthcare API is running...");
});

// ✅ routes AFTER middleware
app.use("/api/auth", authRoutes);
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/labs", labRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use(express.json());
app.use(cors());
app.use("/api/appointments", appointmentRoutes);
// start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});