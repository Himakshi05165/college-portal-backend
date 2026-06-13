const express = require("express");
const router = express.Router();
const Course = require("../models/Course");

router.get("/", async (req, res) => {
  try {
    const courses = await Course.find({ isActive: true })
      .populate("faculty", "name email")
      .sort({ createdAt: -1 });
    res.json({ success: true, courses });
  } catch (error) {
    console.log("GET courses error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    console.log("Add course body:", req.body);
    const { name, code, department, semester, credits, faculty } = req.body;
    const course = await Course.create({ 
      name, code, department, semester, credits, 
      faculty: faculty || null 
    });
    res.status(201).json({ success: true, course });
  } catch (error) {
    console.log("POST course error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Course deleted" });
  } catch (error) {
    console.log("DELETE course error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;