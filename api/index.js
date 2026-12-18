import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

let cafes = [];
let seeded = false;
let nextId = 1;

app.get("/api/cafes", (req, res) => {
  res.json(cafes);
});

app.get("/api/cafes/seeded", (req, res) => {
  res.json({ seeded: seeded });
});

app.post("/api/cafes/seed", (req, res) => {
  if (!seeded) {
    cafes = (req.body.cafes || []).map((cafe) => ({ ...cafe, id: String(nextId++) }));
    seeded = true;
  }
  res.json(cafes);
});

app.post("/api/cafes", (req, res) => {
  const name = String(req.body.name || "").trim();
  if (name === "") {
    return res.status(400).json({ error: "ชื่อร้านห้ามว่าง" });
  }
  const cafe = { ...req.body, name, id: String(nextId++) };
  cafes.push(cafe);
  seeded = true;
  res.status(201).json(cafe);
});

app.put("/api/cafes/:id", (req, res) => {
  const cafe = cafes.find((item) => item.id === req.params.id);
  if (!cafe) {
    return res.status(404).json({ error: "ไม่พบร้านคาเฟ่" });
  }
  Object.assign(cafe, req.body, { id: cafe.id });
  res.json(cafe);
});

app.delete("/api/cafes/:id", (req, res) => {
  const index = cafes.findIndex((item) => item.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "ไม่พบร้านคาเฟ่" });
  }
  cafes.splice(index, 1);
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
