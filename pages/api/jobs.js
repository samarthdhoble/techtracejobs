// pages/api/jobs.js
import dbConnect from "../../lib/mongodb";
import Job from "../../models/Job";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    try {
      const jobs = await Job.find({})
        .sort({ posted_at: -1 })
        .limit(200)
        .lean();
      return res.status(200).json({ success: true, data: jobs });
    } catch (err) {
      console.error("GET /api/jobs error:", err);
      return res.status(500).json({ success: false, error: "DB error" });
    }
  }

  return res.status(405).json({ success: false, error: "Method Not Allowed" });
}
