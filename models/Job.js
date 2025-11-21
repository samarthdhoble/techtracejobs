// models/Job.js
import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, default: "" },
  type: { type: String, default: "" },
  apply_link: { type: String, required: true },
  apply_by: { type: Date, default: null },
  eligibility: { type: String, default: "" },
  location: { type: String, default: "" },
  description: { type: String, default: "" },
  tags: { type: [String], default: [] },
  posted_at: { type: Date, default: Date.now },
  expired: { type: Boolean, default: false } // new flag
});

export default mongoose.models.Job || mongoose.model("Job", JobSchema);
