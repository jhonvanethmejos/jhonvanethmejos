const express = require("express");
const items = require("./items");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API is running", version: "ni_decrainiel" });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

app.get("/api/items", (req, res) => {
  res.json(items.getAll());
});

app.get("/api/items/:id", (req, res) => {
  const item = items.findById(Number(req.params.id));
  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }
  res.json(item);
});

module.exports = app;
