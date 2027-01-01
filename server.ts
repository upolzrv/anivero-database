import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import animeHandler from "./api/anime";
import authHandler from "./api/auth";

const app = express();
const port = Number(process.env.PORT || 10000);
const root = path.dirname(fileURLToPath(import.meta.url));

app.disable("x-powered-by");
app.use(express.json({ limit: "2mb" }));
app.use("/api/anime", (req, res) => animeHandler(req as any, res as any));
app.use("/api/auth", (req, res) => authHandler(req as any, res as any));
app.use(express.static(path.join(root, "dist"), { index: false, maxAge: "1h" }));
app.get(/.*/, (_req, res) => res.sendFile(path.join(root, "dist", "index.html")));

app.listen(port, "0.0.0.0", () => {
  console.log(`AniVero running on port ${port}`);
});
