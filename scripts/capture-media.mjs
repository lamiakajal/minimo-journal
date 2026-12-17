// Captures the README screenshots from a running dev server.
//   npm run dev            (in another terminal)
//   node scripts/capture-media.mjs
// Requires: npm install -D playwright && npx playwright install chromium
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = "docs/images/screens";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

async function shot(name, path, { width, height, mode = "light", scale = 1, mobile = false, act } = {}) {
  const context = await browser.newContext({
    viewport: { width, height },
    colorScheme: mode,
    deviceScaleFactor: scale,
    isMobile: mobile,
    hasTouch: mobile,
  });
  // Choose the edition before the page loads
  await context.addInitScript((value) => localStorage.setItem("minimo-theme", value), mode);
  const page = await context.newPage();
  await page.goto(BASE + path, { waitUntil: "load" });
  // Wait for the loading screen to leave, then show every scroll-reveal element
  await page.waitForSelector(".preloader", { state: "detached", timeout: 20000 });
  await page.evaluate(() => document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible")));
  if (act) await act(page);
  await page.waitForTimeout(1400);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  await context.close();
  console.log("captured", name);
}

await shot("home-light", "/", { width: 1440, height: 900 });
await shot("home-night", "/", { width: 1440, height: 900, mode: "dark" });
await shot("article", "/journal/the-quiet-art-of-a-slow-morning", { width: 1440, height: 900 });
await shot("journal", "/journal", { width: 1440, height: 900 });
await shot("photodiary-lightbox", "/photodiary", {
  width: 1440,
  height: 900,
  act: (page) => page.getByRole("button", { name: /Open photograph: Hand in the air/ }).click(),
});
await shot("notfound", "/this-page-does-not-exist", { width: 1440, height: 900 });
await shot("about", "/about", { width: 1440, height: 900, mode: "dark" });
await shot("tablet", "/", { width: 820, height: 1180 });
await shot("mobile-light", "/", { width: 390, height: 844, scale: 2, mobile: true });
await shot("mobile-night", "/", { width: 390, height: 844, scale: 2, mobile: true, mode: "dark" });
await shot("mobile-menu", "/", {
  width: 390,
  height: 844,
  scale: 2,
  mobile: true,
  act: async (page) => {
    await page.getByRole("button", { name: "Menu" }).click();
    await page.waitForTimeout(1500);
  },
});

await browser.close();
