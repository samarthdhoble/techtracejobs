// lib/adminAuth.js
export default function requireAdmin(req, res) {
  const token =
    req.cookies?.admin_token ||
    req.headers["x-admin-token"] ||
    req.body?.admin_token;

  if (!token || token !== process.env.ADMIN_TOKEN) {
    res.status(401).json({ success: false, error: "Unauthorized" });
    return true; // signal unauthorized
  }

  return false; // authorized
}
