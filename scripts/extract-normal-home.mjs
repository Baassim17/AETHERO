import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const cacheDir = join(root, ".cache");
const outputDir = join(root, "public", "normalcomputing");

const html = await readFile(join(cacheDir, "normalcomputing-home.html"), "utf8");
const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);

if (!bodyMatch || !headMatch) {
  throw new Error("Unable to extract head/body from cached Normal Computing HTML.");
}

const headInlineCss = Array.from(headMatch[1].matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi))
  .map((match) => match[1].trim())
  .filter(Boolean)
  .join("\n\n");

const localizedBodyHtml = bodyMatch[1]
  .replaceAll(
    "https://cdn.prod.website-files.com/67ae4a75c083dc1cf3edce9c/js/normal-computing-01.a0aa6ca1.4b4f86b3d4ad42e7.js",
    "/normalcomputing/normal-webflow.js",
  )
  .replaceAll(
    "https://cdn.jsdelivr.net/gh/SamCharpentier/normal/Normal_Display%20(3).mp4",
    "/videos/normal/display.mp4",
  )
  .replace(/(href|action)="\/(?!\/)/g, '$1="https://www.normalcomputing.com/');

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "home-body.html"), localizedBodyHtml);
await writeFile(join(outputDir, "head-inline.css"), headInlineCss);
await copyFile(join(cacheDir, "normal-shared.css"), join(outputDir, "normal-shared.css"));
await copyFile(join(cacheDir, "normal-webflow.js"), join(outputDir, "normal-webflow.js"));

console.log("Extracted Normal Computing source into public/normalcomputing.");
