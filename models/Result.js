const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
  student:       { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  course:        { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
  semester:      { type: Number, required: true },
  internalMarks: { type: Number, default: 0 },
  externalMarks: { type: Number, default: 0 },
  totalMarks:    { type: Number },
  grade:         { type: String },
  academicYear:  { type: String },
 isPublished: { type: Boolean, default: true },
}, { timestamps: true });

resultSchema.pre("save", async function () {
  this.totalMarks = this.internalMarks + this.externalMarks;
  const p = this.totalMarks;
  if (p >= 90) this.grade = "O";
  else if (p >= 80) this.grade = "A+";
  else if (p >= 70) this.grade = "A";
  else if (p >= 60) this.grade = "B+";
  else if (p >= 50) this.grade = "B";
  else if (p >= 40) this.grade = "C";
  else this.grade = "F";
});

module.exports = mongoose.model("Result", resultSchema);