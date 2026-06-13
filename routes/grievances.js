const express = require("express");
const router = express.Router();
const Grievance = require("../models/Grievance");

// @route   GET /api/grievances
// @desc    Get all grievances
// @access  Private (Admin only)
router.get("/", async (req, res) => {
  try {
    const grievances = await Grievance.find().sort({ createdAt: -1 });
    res.json({ success: true, grievances });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/grievances
// @desc    Submit a grievance
// @access  Public
router.post("/", async (req, res) => {
  try {
    const { studentName, email, subject, description, category } = req.body;
    const grievance = await Grievance.create({
      studentName, email, subject, description, category
    });
    res.status(201).json({ success: true, grievance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PATCH /api/grievances/:id
// @desc    Update grievance status and response
// @access  Private (Admin only)
router.patch("/:id", async (req, res) => {
  try {
    const { status, response } = req.body;
    const grievance = await Grievance.findByIdAndUpdate(
      req.params.id,
      { status, response },
      { new: true }
    );
    res.json({ success: true, grievance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
// @route   DELETE /api/grievances/:id
// @desc    Delete a grievance
// @access  Private
router.delete("/:id", async (req, res) => {
  try {
    await Grievance.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Grievance deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;