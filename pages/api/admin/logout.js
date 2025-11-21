// pages/api/admin/logout.js
import cookie from "cookie";

export default async function handler(req, res) {
  // accept POST or GET
  res.setHeader("Set-Cookie", cookie.serialize("admin_token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: new Date(0),
    path: "/",
  }));
  return res.status(200).json({ success: true });
}
