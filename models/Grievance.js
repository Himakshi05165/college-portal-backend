const mongoose = require("mongoose");

const grievanceSchema = new mongoose.Schema({
  studentName:  { type: String, required: true },
  email:        { type: String, required: true },
  subject:      { type: String, required: true },
  description:  { type: String, required: true },
  category:     { type: String, enum: ["academic", "administrative", "facility", "other"], default: "other" },
  status:       { type: String, enum: ["open", "in-progress", "resolved", "closed"], default: "open" },
  response:     { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Grievance", grievanceSchema);