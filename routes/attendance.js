const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");
const Student = require("../models/Student");

// Get attendance for a course
router.get("/:courseId", async (req, res) => {
  try {
    const attendance = await Attendance.find({ course: req.params.courseId })
      .populate("records.student")
      .sort({ date: -1 });
    res.json({ success: true, attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get attendance for a student
router.get("/student/:studentId", async (req, res) => {
  try {
    const attendance = await Attendance.find({
      "records.student": req.params.studentId
    }).populate("course", "name code");
    
    const summary = attendance.map(a => {
      const record = a.records.find(r => r.student.toString() === req.params.studentId);
      return {
        course: a.course,
        date: a.date,
        status: record?.status || "absent"
      };
    });
    
    res.json({ success: true, attendance: summary });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Mark attendance
router.post("/", async (req, res) => {
  try {
    const { courseId, facultyId, date, records } = req.body;
    
    // Check if attendance already marked for this date
    const existing = await Attendance.findOne({ course: courseId, date: new Date(date) });
    if (existing) {
      existing.records = records;
      await existing.save();
      return res.json({ success: true, message: "Attendance updated" });
    }
    
    const attendance = await Attendance.create({
      course: courseId, faculty: facultyId, date, records
    });
    res.status(201).json({ success: true, attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;