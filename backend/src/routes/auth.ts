import express, { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { prisma } from "../db";
import { JWT_SECRET } from "../middleware/auth";

const r = Router();
r.use(express.urlencoded({ extended: false }));

let resetUsed = false;
let resetFailures = 0;

function resetActive() {
  const hash = process.env.ADMIN_RESET_CODE_HASH || "";
  const expiresAt = Number(process.env.ADMIN_RESET_EXPIRES_AT || 0);
  return Boolean(hash && expiresAt > Date.now() && !resetUsed && resetFailures < 5);
}

function codeMatches(code: string) {
  const expected = Buffer.from(process.env.ADMIN_RESET_CODE_HASH || "", "hex");
  const actual = crypto.createHash("sha256").update(code).digest();
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}

function resetPage(message = "") {
  const safeMessage = message.replace(/[<>&"]/g, "");
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Reset Password Admin Amoraga</title><style>body{font-family:system-ui,sans-serif;margin:0;background:#f6f3ef;color:#1f2937}main{max-width:420px;margin:8vh auto;background:#fff;padding:28px;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.08)}label{display:block;margin:14px 0 6px;font-weight:600}input{width:100%;box-sizing:border-box;padding:12px;border:1px solid #d1d5db;border-radius:10px}button{width:100%;margin-top:20px;padding:12px;border:0;border-radius:10px;background:#7c4a21;color:#fff;font-weight:700}.msg{color:#991b1b}</style></head><body><main><h1>Reset Password Admin</h1><p>Atur password baru untuk admin Amoraga.</p>${safeMessage ? `<p class="msg">${safeMessage}</p>` : ""}<form method="post" action="/api/auth/admin-reset"><label>Username</label><input name="username" value="admin" readonly autocomplete="username"><label>Kode reset</label><input name="code" required autocomplete="one-time-code"><label>Password baru</label><input name="password" type="password" required minlength="10" autocomplete="new-password"><label>Ulangi password baru</label><input name="confirmPassword" type="password" autocomplete="new-password"><button type="submit">Simpan password baru</button></form></main></body></html>`;
}

r.get("/admin-reset", (_req, res) => {
  if (!resetActive()) return res.status(403).send("Reset tidak aktif");
  res.type("html").send(resetPage());
});

r.post("/admin-reset", async (req, res) => {
  if (!resetActive()) return res.status(403).send("Reset tidak aktif");
  const code = String(req.body?.code || "");
  const password = String(req.body?.password || "");
  const confirmPassword = String(req.body?.confirmPassword || "");
  if (!codeMatches(code)) {
    resetFailures += 1;
    return res.status(401).type("html").send(resetPage("Kode reset salah."));
  }
  if (password.length < 10) return res.status(400).type("html").send(resetPage("Password minimal 10 karakter."));
  if (confirmPassword && confirmPassword !== password) return res.status(400).type("html").send(resetPage("Ulangi password tidak sama."));
  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.adminUser.update({ where: { username: "admin" }, data: { passwordHash } });
  resetUsed = true;
  res.type("html").send('<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Password Berhasil Direset</title></head><body><main style="font-family:system-ui,sans-serif;max-width:420px;margin:8vh auto;padding:28px"><h1>Password berhasil direset</h1><p>Silakan login kembali sebagai admin.</p><p><a href="/admin/login">Ke halaman login</a></p></main></body></html>');
});

r.post("/login", async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: "username and password required" });
  const user = await prisma.adminUser.findUnique({ where: { username: String(username) } });
  if (!user || !(await bcrypt.compare(String(password), user.passwordHash)))
    return res.status(401).json({ error: "Invalid credentials" });
  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: "12h" });
  res.json({ token, user: { id: user.id, username: user.username } });
});

export default r;
