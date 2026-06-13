const mongoose = require("mongoose");

const admissionSchema = new mongoose.Schema({
  applicantName: { type: String, required: true },
  email:         { type: String, required: true },
  phone:         { type: String, required: true },
  dob:           { type: Date },
  gender:        { type: String, enum: ["male", "female", "other"] },
  address:       { type: String },
  department:    { type: String, required: true },
  previousMarks: { type: Number },
  status:        { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  remarks:       { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Admission", admissionSchema);