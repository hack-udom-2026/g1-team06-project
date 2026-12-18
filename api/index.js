import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

let dbReady = null;

function ensureDb() {
  if (dbReady === null) {
    dbReady = env.DB.prepare(`
      CREATE TABLE IF NOT EXISTS cafes (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        zone TEXT NOT NULL DEFAULT '',
        detail TEXT NOT NULL DEFAULT '',
        tags TEXT NOT NULL DEFAULT '[]',
        hours TEXT NOT NULL DEFAULT '',
        phone TEXT NOT NULL DEFAULT '',
        map TEXT NOT NULL DEFAULT '',
        ig TEXT NOT NULL DEFAULT '',
        image TEXT NOT NULL DEFAULT ''
      )
    `).run();
  }
  return dbReady;
}

function toApiCafe(row) {
  if (!row) {
    return null;
  }
  let tags = [];
  try {
    tags = JSON.parse(row.tags || "[]");
  } catch {
    tags = [];
  }
  return { ...row, tags: tags };
}

function tagsToJson(tags) {
  return JSON.stringify(Array.isArray(tags) ? tags : []);
}

async function allCafes() {
  const { results } = await env.DB.prepare("SELECT * FROM cafes ORDER BY rowid").all();
  return results.map(toApiCafe);
}

app.get("/api/cafes", async (req, res) => {
  await ensureDb();
  res.json(await allCafes());
});

app.get("/api/cafes/seeded", (req, res) => {
  res.json({ seeded: true });
});

app.post("/api/cafes/seed", async (req, res) => {
  await ensureDb();
  res.json(await allCafes());
});

app.post("/api/cafes", async (req, res) => {
  await ensureDb();
  const body = req.body || {};
  const name = String(body.name || "").trim();
  if (name === "") {
    return res.status(400).json({ error: "ชื่อร้านห้ามว่าง" });
  }

  const cafe = await env.DB.prepare(
    "INSERT INTO cafes (id, name, zone, detail, tags, hours, phone, map, ig, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *"
  ).bind(
    crypto.randomUUID(),
    name,
    String(body.zone || ""),
    String(body.detail || ""),
    tagsToJson(body.tags),
    String(body.hours || ""),
    String(body.phone || ""),
    String(body.map || ""),
    String(body.ig || ""),
    String(body.image || "")
  ).first();

  res.status(201).json(toApiCafe(cafe));
});

app.put("/api/cafes/:id", async (req, res) => {
  await ensureDb();
  const body = req.body || {};
  const existing = await env.DB.prepare("SELECT * FROM cafes WHERE id = ?").bind(req.params.id).first();
  if (!existing) {
    return res.status(404).json({ error: "ไม่พบร้านคาเฟ่" });
  }

  const cafe = await env.DB.prepare(
    "UPDATE cafes SET name = ?, zone = ?, detail = ?, tags = ?, hours = ?, phone = ?, map = ?, ig = ?, image = ? WHERE id = ? RETURNING *"
  ).bind(
    String(body.name ?? existing.name),
    String(body.zone ?? existing.zone),
    String(body.detail ?? existing.detail),
    body.tags !== undefined ? tagsToJson(body.tags) : existing.tags,
    String(body.hours ?? existing.hours),
    String(body.phone ?? existing.phone),
    String(body.map ?? existing.map),
    String(body.ig ?? existing.ig),
    String(body.image ?? existing.image),
    req.params.id
  ).first();

  res.json(toApiCafe(cafe));
});

app.delete("/api/cafes/:id", async (req, res) => {
  await ensureDb();
  const existing = await env.DB.prepare("SELECT id FROM cafes WHERE id = ?").bind(req.params.id).first();
  if (!existing) {
    return res.status(404).json({ error: "ไม่พบร้านคาเฟ่" });
  }
  await env.DB.prepare("DELETE FROM cafes WHERE id = ?").bind(req.params.id).run();
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
