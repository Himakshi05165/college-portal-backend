const express = require("express");
const router = express.Router();
const Notice = require("../models/Notice");

// @route   GET /api/notices
// @desc    Get all notices
// @access  Public
router.get("/", async (req, res) => {
  try {
    const notices = await Notice.find({ isActive: true })
      .populate("postedBy", "name")
      .sort({ createdAt: -1 });
    res.json({ success: true, notices });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/notices
// @desc    Create a notice
// @access  Private (Admin/Faculty)
router.post("/", async (req, res) => {
  try {
    const { title, content, targetRole, postedBy } = req.body;
    const notice = await Notice.create({ title, content, targetRole, postedBy });
    res.status(201).json({ success: true, notice });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/notices/:id
// @desc    Delete a notice
// @access  Private (Admin only)
router.delete("/:id", async (req, res) => {
  try {
    await Notice.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Notice deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;