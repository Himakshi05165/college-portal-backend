const express = require("express");
const router = express.Router();
const Result = require("../models/Result");

router.get("/student/:studentId", async (req, res) => {
  try {
    const results = await Result.find({
      student: req.params.studentId
    }).populate("course", "name code");
    res.json({ success: true, results });
  } catch (error) {
    console.log("GET results error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get("/course/:courseId", async (req, res) => {
  try {
    const results = await Result.find({ course: req.params.courseId })
      .populate("student");
    res.json({ success: true, results });
  } catch (error) {
    console.log("GET course results error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const results = await Result.find()
      .populate("student")
      .populate("course", "name code");
    res.json({ success: true, results });
  } catch (error) {
    console.log("GET all results error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    console.log("Add result body:", req.body);
    const { student, course, semester, internalMarks, externalMarks, academicYear } = req.body;

    const existing = await Result.findOne({ student, course });
    if (existing) {
      existing.internalMarks = internalMarks;
      existing.externalMarks = externalMarks;
      existing.semester = semester;
      existing.academicYear = academicYear || "";
      await existing.save();
      return res.json({ success: true, result: existing });
    }

    const result = await Result.create({
      student, course, semester, 
      internalMarks, externalMarks,
      academicYear: academicYear || ""
    });
    res.status(201).json({ success: true, result });
  } catch (error) {
    console.log("POST result error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

router.patch("/:id/publish", async (req, res) => {
  try {
    const result = await Result.findByIdAndUpdate(
      req.params.id,
      { isPublished: true },
      { new: true }
    );
    res.json({ success: true, result });
  } catch (error) {
    console.log("PATCH result error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;