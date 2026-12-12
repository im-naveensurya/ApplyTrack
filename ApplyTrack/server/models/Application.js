import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  companyName: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  location: { type: String, trim: true, maxlength: 100, default: "" },
  jobType: { type: String, enum: ["Full-time", "Part-time", "Internship", "Contract", "Other"], default: "Full-time" },
  status: { type: String, enum: ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"], default: "Applied" },
  appliedDate: { type: Date, default: Date.now },
  interviewDate: { type: Date, default: null },
  jobDescription: { type: String, maxlength: 5000, default: "" },
  notes: { type: String, maxlength: 3000, default: "" }
}, { timestamps: true });

export default mongoose.model("Application", applicationSchema);
