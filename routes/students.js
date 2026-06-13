const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Student = require("../models/Student");

// @route   GET /api/students
// @desc    Get all students with their profiles
// @access  Private (Admin only)
router.get("/", async (req, res) => {
  try {
    const students = await Student.find().populate("user", "name email isActive");
    res.json({ success: true, students });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/students
// @desc    Add a new student (creates user + student profile)
// @access  Private (Admin only)
router.post("/", async (req, res) => {
  try {
    const { name, email, password, rollNumber, department, semester, batch, phone, address, dob, gender } = req.body;

    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email already registered" });
    }

    // Check if roll number already exists
    const existingRoll = await Student.findOne({ rollNumber });
    if (existingRoll) {
      return res.status(400).json({ success: false, message: "Roll number already exists" });
    }

    // Create user account
    const user = await User.create({ name, email, password, role: "student" });

    // Create student profile
    const student = await Student.create({
      user: user._id, rollNumber, department, semester, batch, phone, address, dob, gender
    });

    res.status(201).json({ success: true, student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/students/:id
// @desc    Delete a student
// @access  Private (Admin only)
router.delete("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    // Delete user account too
    await User.findByIdAndDelete(student.user);
    await Student.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Student deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
// Get student profile by user ID
router.get("/user/:userId", async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.params.userId }).populate("user", "name email");
    if (!student) {
      return res.status(404).json({ success: false, message: "Student profile not found" });
    }
    res.json({ success: true, student });
  } catch (error) {
    console.log("GET student by user error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;