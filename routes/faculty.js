const express = require("express");
const router = express.Router();
const User = require("../models/User");

// @route   GET /api/faculty
// @desc    Get all faculty
// @access  Private (Admin only)
router.get("/", async (req, res) => {
  try {
    const faculty = await User.find({ role: "faculty" }).select("-password");
    res.json({ success: true, faculty });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/faculty/:id
// @desc    Delete a faculty member
// @access  Private (Admin only)
router.delete("/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Faculty deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;