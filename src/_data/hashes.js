import path from "node:path";
import fs from "node:fs/promises";
import crypto from "node:crypto";

async function getHash(filename) {
  const url = new URL(path.posix.join("../static", filename), import.meta.url);
  const data = await fs.readFile(url);
  const params = new URLSearchParams({
    v: crypto.hash("sha256", data).slice(0, 8),
  });
  return `${filename}?${params}`;
}

export default async function () {
  const faviconPng = await getHash("/favicon.png");
  const faviconSvg = await getHash("/favicon.svg");
  return { faviconPng, faviconSvg };
}
