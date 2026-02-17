const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

/* ===============================
   MONGODB CONNECTION
================================= */

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* ===============================
   DEVICE SCHEMA
================================= */

const deviceSchema = new mongoose.Schema({
  model: { type: String, required: true },
  issue: { type: String, required: true },
  status: { type: String, default: "Pending" },
  technician: { type: String },
  repairCost: { type: Number },
  dateReceived: { type: Date, default: Date.now },
  dateCompleted: { type: Date }
});

const Device = mongoose.model("Device", deviceSchema);

/* ===============================
   ROUTES
================================= */

// GET all devices
app.get("/api/devices", async (req, res) => {
  const devices = await Device.find();
  res.json(devices);
});

// ADD new device
app.post("/api/devices", async (req, res) => {
  const newDevice = new Device(req.body);
  await newDevice.save();
  res.status(201).json(newDevice);
});

// UPDATE status
app.put("/api/devices/:id", async (req, res) => {
  const updated = await Device.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE device
app.delete("/api/devices/:id", async (req, res) => {
  await Device.findByIdAndDelete(req.params.id);
  res.json({ message: "Device deleted" });
});

/* ===============================
   SERVER START
================================= */

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
