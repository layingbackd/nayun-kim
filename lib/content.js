import { readFile } from "node:fs/promises";
import path from "node:path";

export async function getContent() {
  const file = path.join(process.cwd(), "data", "content.json");
  const raw = await readFile(file, "utf8");
  return JSON.parse(raw);
}

export function youtubeId(value) {
  const text = String(value || "").trim();
  if (!text) return "";
  const match = text.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
  if (match) return match[1];
  return /^[A-Za-z0-9_-]{11}$/.test(text) ? text : "";
}
