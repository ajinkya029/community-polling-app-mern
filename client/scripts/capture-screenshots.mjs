import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, "../..");
const output = path.join(projectRoot, "screenshots");
await mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
try {
  await page.goto("http://localhost:5173", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(output, "home.png"), fullPage: true });

  await page.getByRole("link", { name: /log in/i }).click();
  await page.getByLabel("Email address").fill("member@example.com");
  await page.getByLabel("Password").fill("password123");
  await page.getByRole("button", { name: /log in/i }).click();
  await page.waitForURL("**/");
  await page.locator(".poll-card").first().click();
  await page.waitForURL("**/poll/**");
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(output, "poll-results.png"), fullPage: true });
  console.log(`Screenshots saved in ${output}`);
} finally {
  await browser.close();
}
