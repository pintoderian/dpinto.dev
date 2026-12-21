// Genera public/cv/derian-pinto-mendoza-cv.pdf a partir de la página /cv.
// Levanta `astro dev`, imprime la página con Chrome o Edge en modo headless y apaga el servidor.
// Uso: pnpm cv   (ruta del navegador configurable con la variable CHROME_PATH)
import { spawn, execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const port = 4329;
const output = resolve("public/cv/derian-pinto-mendoza-cv.pdf");

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium"
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) throw new Error("No encontré Chrome ni Edge. Define CHROME_PATH.");

const server = spawn(`pnpm astro dev --force --port ${port}`, { shell: true, stdio: ["ignore", "ignore", "inherit"] });

try {
  const url = `http://localhost:${port}/cv`;
  for (let i = 0; ; i++) {
    try {
      if ((await fetch(url)).ok) break;
    } catch {}
    if (i > 60) throw new Error("El servidor de Astro no respondió.");
    await new Promise((r) => setTimeout(r, 500));
  }
  mkdirSync(resolve("public/cv"), { recursive: true });
  execFileSync(browser, [
    "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
    "--virtual-time-budget=10000", `--print-to-pdf=${output}`, url
  ], { stdio: "ignore" });
  console.log(`CV generado: ${output}`);
} finally {
  if (process.platform === "win32") spawn("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" });
  else server.kill();
}
