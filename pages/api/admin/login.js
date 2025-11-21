// pages/api/admin/login.js
import { serialize } from "cookie";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "Method Not Allowed" });
  }

  const { password } = req.body || {};

  if (!process.env.ADMIN_TOKEN) {
    console.error("ADMIN_TOKEN not set in .env.local");
    return res.status(500).json({ success: false, error: "Server misconfigured" });
  }

  if (!password) {
    return res.status(400).json({ success: false, error: "Password required" });
  }

  // Accept either ADMIN_PASSWORD (friendly) OR ADMIN_TOKEN (long token)
  const okPassword =
    (process.env.ADMIN_PASSWORD && password === process.env.ADMIN_PASSWORD) ||
    password === process.env.ADMIN_TOKEN;

  if (okPassword) {
    // Always set cookie value to ADMIN_TOKEN (so sessions are tied to the secure token)
    res.setHeader(
      "Set-Cookie",
      serialize("admin_token", process.env.ADMIN_TOKEN, {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      })
    );
    return res.status(200).json({ success: true });
  }

  return res.status(401).json({ success: false, error: "Invalid password" });
}
