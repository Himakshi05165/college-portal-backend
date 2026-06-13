const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  course:   { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
  faculty:  { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date:     { type: Date, required: true },
  records:  [{
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    status:  { type: String, enum: ["present", "absent", "late"], default: "absent" },
  }],
}, { timestamps: true });

module.exports = mongoose.model("Attendance", attendanceSchema);