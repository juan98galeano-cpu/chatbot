import express from "express";
import path from "node:path";
import chatHandler from "./api/chat.js";

const app = express();

app.use(express.json());

app.all("/api/chat", (req, res) => chatHandler(req, res));

app.get("/", (_req, res) => {
  res.sendFile(path.join(process.cwd(), "index.html"));
});

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en http://0.0.0.0:${PORT}`);
});
