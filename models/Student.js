const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  user:        { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  rollNumber:  { type: String, required: true, unique: true },
  department:  { type: String, required: true },
  semester:    { type: Number, required: true },
  batch:       { type: String },
  phone:       { type: String },
  address:     { type: String },
  dob:         { type: Date },
  gender:      { type: String, enum: ["male", "female", "other"] },
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);