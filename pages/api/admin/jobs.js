// pages/api/admin/jobs.js
import dbConnect from "../../../lib/mongodb";
import Job from "../../../models/Job";
import requireAdmin from "../../../lib/adminAuth";

export default async function handler(req, res) {
  // Middleware check (only this is needed)
  const unauthorized = requireAdmin(req, res);
  if (unauthorized) return;

  await dbConnect();

  try {
    // CREATE job
    if (req.method === "POST") {
      const payload = req.body || {};
      if (!payload.title || !payload.apply_link) {
        return res.status(400).json({
          success: false,
          error: "Missing required fields: title and apply_link",
        });
      }

      if (payload.apply_by) payload.apply_by = new Date(payload.apply_by);

      const job = await Job.create(payload);
      return res.status(201).json({ success: true, data: job });
    }

    // UPDATE job
    if (req.method === "PUT") {
      const { id, ...updates } = req.body || {};

      if (!id)
        return res
          .status(400)
          .json({ success: false, error: "Missing job id" });

      if (updates.apply_by) updates.apply_by = new Date(updates.apply_by);

      const job = await Job.findByIdAndUpdate(id, updates, { new: true });

      if (!job)
        return res
          .status(404)
          .json({ success: false, error: "Job not found" });

      return res.status(200).json({ success: true, data: job });
    }

    // DELETE job
    if (req.method === "DELETE") {
      const id = req.query.id || req.body?.id;

      if (!id)
        return res
          .status(400)
          .json({ success: false, error: "Missing job id" });

      const job = await Job.findByIdAndDelete(id);

      if (!job)
        return res
          .status(404)
          .json({ success: false, error: "Job not found" });

      return res.status(200).json({ success: true, data: job });
    }

    // fallback
    return res
      .status(405)
      .json({ success: false, error: "Method Not Allowed" });
  } catch (err) {
    console.error("ADMIN /api/admin/jobs error:", err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
}
