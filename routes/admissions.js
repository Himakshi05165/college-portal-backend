const express = require("express");
const router = express.Router();
const Admission = require("../models/Admission");

// @route   GET /api/admissions
// @desc    Get all admissions
// @access  Private (Admin only)
router.get("/", async (req, res) => {
  try {
    const admissions = await Admission.find().sort({ createdAt: -1 });
    res.json({ success: true, admissions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/admissions
// @desc    Submit admission application
// @access  Public
router.post("/", async (req, res) => {
  try {
    const { applicantName, email, phone, dob, gender, address, department, previousMarks } = req.body;
    const admission = await Admission.create({
      applicantName, email, phone, dob, gender, address, department, previousMarks
    });
    res.status(201).json({ success: true, admission });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PATCH /api/admissions/:id
// @desc    Update admission status
// @access  Private (Admin only)
router.patch("/:id", async (req, res) => {
  try {
    const { status, remarks } = req.body;
    const admission = await Admission.findByIdAndUpdate(
      req.params.id,
      { status, remarks },
      { new: true }
    );
    res.json({ success: true, admission });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
// @route   DELETE /api/admissions/:id
// @desc    Delete an admission
// @access  Private (Admin only)
router.delete("/:id", async (req, res) => {
  try {
    await Admission.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Admission deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;